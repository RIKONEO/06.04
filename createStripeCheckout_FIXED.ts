import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { order_data } = await req.json();

    if (!order_data) {
      return Response.json({ error: 'order_data is required' }, { status: 400 });
    }

    // Validate order data
    if (!order_data.items || order_data.items.length === 0) {
      return Response.json({ error: 'Order must have items' }, { status: 400 });
    }

    // Create line items for Stripe
    const lineItems = order_data.items.map(item => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.product_name,
          description: item.variant ? `Variant: ${item.variant}` : undefined,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // Add shipping as a line item
    if (order_data.shipping_cost > 0) {
      lineItems.push({
        price_data: {
          currency: 'eur',
          product_data: {
            name: 'Shipping',
          },
          unit_amount: Math.round(order_data.shipping_cost * 100),
        },
        quantity: 1,
      });
    }

    // Build session config with discount (create coupon first if needed)
    let discounts = undefined;
    if (order_data.discount_amount > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: Math.round(order_data.discount_amount * 100),
        currency: 'eur',
        duration: 'once',
        name: 'BLACK Member Discount',
      });
      discounts = [{ coupon: coupon.id }];
    }

    const sessionConfig = {
      payment_method_types: ['card', 'paypal', 'sepa_debit'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/Checkout?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/Checkout?canceled=true`,
      customer_email: user.email,
      metadata: {
        // Store ALL order data in metadata
        // Webhook will use this to create the order
        order_data: JSON.stringify(order_data),
      },
      ...(discounts && { discounts }),
    };

    const session = await stripe.checkout.sessions.create(sessionConfig);

    return Response.json({ 
      sessionId: session.id,
      url: session.url 
    });

  } catch (error) {
    console.error('Stripe checkout error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});
