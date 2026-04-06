import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

// ─── Security Helpers ─────────────────────────────────────────────────────────
function json(data, status = 200) {
  return Response.json(data, { status });
}

async function getBase44AndUser(req) {
  const base44 = createClientFromRequest(req);
  let user = null;
  try { user = await base44.auth.me(); } catch {}
  return { base44, user };
}

async function requireAuthAndRole(req, allowedRoles = []) {
  const { base44, user } = await getBase44AndUser(req);
  if (!user?.email) return { base44, user: null, error: json({ error: 'Unauthorized' }, 401) };
  const role = user.role === 'admin' ? 'admin' : user.data?.is_warehouse_manager ? 'warehouse' : 'user';
  if (!allowedRoles.includes(role)) return { base44, user, error: json({ error: 'Forbidden' }, 403) };
  return { base44, user, role, error: null };
}

// ─── Allowed status transitions (whitelist) ───────────────────────────────────
const ALLOWED_TRANSITIONS = {
  'Pending':    ['Processing'],
  'Processing': ['Packing'],
  'Packing':    ['Packed'],
  'Packed':     ['Shipped'],
  'Shipped':    ['Completed'],
};

// ─── Main ─────────────────────────────────────────────────────────────────────
Deno.serve(async (req) => {
  try {

    // ✅ POST only
    if (req.method !== 'POST') return json({ error: 'Method Not Allowed' }, 405);

    // ✅ Warehouse or admin only
    const { base44, user, error } = await requireAuthAndRole(req, ['admin', 'warehouse']);
    if (error) return error;

    // ✅ Parse body
    let body;
    try { body = await req.json(); } catch { return json({ error: 'Invalid JSON body' }, 400); }

    const { orderId, newStatus } = body;

    if (!orderId || typeof orderId !== 'string') return json({ error: 'orderId is required' }, 400);
    if (!newStatus || typeof newStatus !== 'string') return json({ error: 'newStatus is required' }, 400);

    // ✅ Fetch order
    const order = await base44.asServiceRole.entities.Order.get(orderId);
    if (!order) return json({ error: 'Order not found' }, 404);

    const currentStatus = order.status;

    // ✅ Idempotency: already in target status?
    if (currentStatus === newStatus) {
      return json({ success: true, note: 'Already in target status', status: currentStatus });
    }

    // ✅ Whitelist: only allow defined forward transitions
    const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
    if (!allowed.includes(newStatus)) {
      return json({
        error: `Invalid transition: ${currentStatus} → ${newStatus}. Allowed: ${allowed.join(', ') || 'none'}`,
      }, 400);
    }

    // ✅ Update
    await base44.asServiceRole.entities.Order.update(orderId, { status: newStatus });

    // ✅ Audit log
    await base44.asServiceRole.entities.WarehouseActivityLog.create({
      action_type: 'order_status_changed',
      description: `Order #${order.invoice_number || orderId.slice(0, 8)}: ${currentStatus} → ${newStatus}`,
      user_email: user.email,
      order_id: orderId,
      old_value: currentStatus,
      new_value: newStatus,
    }).catch(err => console.error('[updateOrderStatus] Audit log failed:', err));

    console.log('[updateOrderStatus] Success:', orderId, currentStatus, '→', newStatus);

    return json({ success: true, orderId, oldStatus: currentStatus, newStatus });

  } catch (err) {
    console.error('[updateOrderStatus] Error:', err);
    return json({ error: 'Internal server error' }, 500);
  }
});
