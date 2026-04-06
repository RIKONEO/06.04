import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  
  const signature = req.headers.get('stripe-signature');
  const body = await req.text();

  let event;

  try {
    // For webhook verification, you'll need to set STRIPE_WEBHOOK_SECRET
    const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    
    if (webhookSecret) {
      event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
    } else {
      // For testing without webhook secret
      event = JSON.parse(body);
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;

        // Get order data from metadata
        const orderDataStr = session.metadata.order_data;
        
        if (!orderDataStr) {
          console.error('No order_data in session metadata');
          break;
        }

        let orderData;
        try {
          orderData = JSON.parse(orderDataStr);
        } catch (err) {
          console.error('Failed to parse order_data:', err);
          break;
        }

        // CREATE ORDER with status='Pending' (warehouse will change to Processing)
        const order = await base44.asServiceRole.entities.Order.create({
          user_email: orderData.user_email,
          items: orderData.items,
          total: orderData.total,
          status: 'Pending', // ✅ Start as Pending, not Processing
          invoice_number: orderData.invoice_number,
          shipping_name: orderData.shipping_name,
          shipping_address: orderData.shipping_address,
          shipping_city: orderData.shipping_city,
          shipping_postal: orderData.shipping_postal,
          shipping_country: orderData.shipping_country,
          shipping_cost: orderData.shipping_cost,
          discount_amount: orderData.discount_amount,
          is_black_member: orderData.is_black_member,
          package_size: orderData.package_size,
          stripe_payment_id: session.payment_intent || session.id,
        });

        console.log(`Order ${order.id} created with status='Pending' after payment`);

        // Log activity
        await base44.asServiceRole.entities.WarehouseActivityLog.create({
          action_type: 'order_created',
          description: `Order #${order.id.slice(0, 8)} created - Payment received - ${orderData.items.length} items`,
          user_email: orderData.user_email,
          order_id: order.id,
        });

        // Create notification for warehouse
        await base44.asServiceRole.entities.WarehouseNotification.create({
          title: 'New Order Received',
          message: `Order #${order.invoice_number} - ${orderData.items.length} items - €${orderData.total.toFixed(2)}`,
          type: 'new_order',
          status: 'unread',
          order_id: order.id,
        });

        // Clear cart items
        try {
          const userCartItems = await base44.asServiceRole.entities.CartItem.filter({ 
            user_email: orderData.user_email 
          });
          await Promise.allSettled(
            userCartItems.map(item => base44.asServiceRole.entities.CartItem.delete(item.id))
          );
        } catch (err) {
          console.error('Failed to clear cart:', err);
        }

        // Update product stock (fire-and-forget)
        Promise.allSettled(
          (orderData.items || []).map(async (orderItem) => {
            try {
              const product = await base44.asServiceRole.entities.Product.get(orderItem.product_id);
              if (product) {
                const newStock = Math.max(0, (product.stock || 100) - orderItem.quantity);
                await base44.asServiceRole.entities.Product.update(product.id, { stock: newStock });
                
                // Log inventory change
                await base44.asServiceRole.entities.InventoryLog.create({
                  product_id: product.id,
                  product_name: product.name,
                  change_type: 'order',
                  quantity_change: -orderItem.quantity,
                  new_stock: newStock,
                  user_email: 'system',
                  notes: `Order #${order.invoice_number}`,
                });
              }
            } catch {
              // Stock update is best-effort
            }
          })
        );

        break;
      }

      case 'payment_intent.succeeded': {
        console.log('Payment succeeded:', event.data.object.id);
        break;
      }

      case 'payment_intent.payment_failed': {
        console.log('Payment failed:', event.data.object.id);
        // No order is created - this is correct!
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return Response.json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    return Response.json({ error: error.message }, { status: 400 });
  }
});
