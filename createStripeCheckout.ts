import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe@17.5.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.99;

function getUserRole(user: any): string {
  if (!user) return 'guest';
  if (user._app_role === 'hiimneo') return 'hiimneo';
  if (user._app_role === 'admin') return 'admin';
  if (user?.is_warehouse_manager) return 'warehouse';
  return 'user';
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { order_id } = await req.json();
    if (!order_id) {
      return Response.json({ error: 'order_id is required' }, { status: 400 });
    }

    const order = await base44.asServiceRole.entities.Order.get(order_id);
    if (!order) {
      return Response.json({ error: 'Order not found' }, { status: 404 });
    }

    // Verify order belongs to the authenticated user
    const role = getUserRole(user);
    if (order.user_email !== user.email && role !== 'hiimneo' && role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Only AwaitingPayment orders can be paid
    if (order.status !== 'AwaitingPayment') {
      return Response.json({ error: 'Order is not awaiting payment' }, { status: 400 });
    }

    // ✅ SECURITY: Verify prices from database — never trust frontend prices
    const verifiedItems: any[] = [];
    let serverSubtotal = 0;

    for (const item of order.items) {
      const product = await base44.asServiceRole.entities.Product.get(item.product_id);
      if (!product) {
        return Response.json({ error: `Product not found: ${item.product_id}` }, { status: 400 });
      }

      const serverPrice = product.price;
      const quantity = Math.max(1, parseInt(item.quantity) || 1);

      verifiedItems.push({
        product_name: product.name,
        variant: item.variant || null,
        price: serverPrice,
        quantity,
      });

      serverSubtotal += serverPrice * quantity;
    }

    // ✅ Recalculate shipping server-side
    const serverShipping = serverSubtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

    // ✅ Recalculate discount server-side from user object, not order
    const serverDiscount = user.is_black_member ? serverSubtotal * 0.1 : 0;

    const serverTotal = serverSubtotal - serverDiscount + serverShipping;

    // ✅ Update order with verified prices before creating Stripe session
    await base44.asServiceRole.entities.Order.update(order.id, {
      items: order.items.map((item: any, i: number) => ({
        ...item,
        price: verifiedItems[i].price,
      })),
      total: serverTotal,
      shipping_cost: serverShipping,
      discount_amount: serverDiscount,
      is_black_member: user.is_black_member || false,
    });

    // Build Stripe line items from verified prices
    const lineItems: any[] = verifiedItems.map((item) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.product_name,
          description: item.variant ? `Variant: ${item.variant}` : undefined,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    if (serverShipping > 0) {
      lineItems.push({
        price_data: {
          currency: 'eur',
          product_data: { name: 'Shipping (DHL)' },
          unit_amount: Math.round(serverShipping * 100),
        },
        quantity: 1,
      });
    }

    const sessionConfig: any = {
      payment_method_types: ['card', 'paypal', 'sepa_debit'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/Checkout?success=true&order_id=${order_id}`,
      cancel_url: `${req.headers.get('origin')}/Checkout?canceled=true`,
      customer_email: user.email,
      metadata: {
        order_id: order.id,
        invoice_number: order.invoice_number,
      },
    };

    if (serverDiscount > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: Math.round(serverDiscount * 100),
        currency: 'eur',
        duration: 'once',
        name: 'BLACK Member Discount',
      });
      sessionConfig.discounts = [{ coupon: coupon.id }];
    }

    const session = await stripe.checkout.sessions.create(sessionConfig);

    await base44.asServiceRole.entities.Order.update(order.id, {
      stripe_payment_id: session.id,
    });

    return Response.json({ sessionId: session.id, url: session.url });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Stripe checkout error:', message);
    return Response.json({ error: message }, { status: 500 });
  }
});
