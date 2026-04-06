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

// ─── Allowed package sizes ────────────────────────────────────────────────────
const ALLOWED_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

// ─── Main ─────────────────────────────────────────────────────────────────────
Deno.serve(async (req) => {
  try {

    // ✅ POST only
    if (req.method !== 'POST') return json({ error: 'Method Not Allowed' }, 405);

    // ✅ Warehouse or admin only — P0: prevents regular users triggering DHL on any order
    const { base44, user, error } = await requireAuthAndRole(req, ['admin', 'warehouse']);
    if (error) return error;

    // ✅ Parse body
    let body;
    try { body = await req.json(); } catch { return json({ error: 'Invalid JSON body' }, 400); }

    const { order_id, package_size } = body;

    if (!order_id || typeof order_id !== 'string') {
      return json({ error: 'order_id is required' }, 400);
    }

    // ✅ Whitelist package_size
    if (!package_size || !ALLOWED_SIZES.includes(package_size)) {
      return json({ error: `package_size must be one of: ${ALLOWED_SIZES.join(', ')}` }, 400);
    }

    // ✅ Fetch order
    let order;
    try { order = await base44.asServiceRole.entities.Order.get(order_id); } catch {
      return json({ error: 'Order not found' }, 404);
    }
    if (!order) return json({ error: 'Order not found' }, 404);

    // ✅ Only Packed orders can request DHL labels
    if (order.status !== 'Packed') {
      return json({ error: `Order must be Packed (current: ${order.status})` }, 400);
    }

    // ✅ Idempotency: already has label?
    if (order.tracking_number || order.dhl_label_url) {
      console.log('[dhlLabelRequest] Already has label, skipping:', order_id);
      return json({ success: true, status: 'already_has_label', order_id: order.id });
    }

    // ✅ Idempotency: already requested?
    if (order.dhl_request_sent_at) {
      console.log('[dhlLabelRequest] Already requested, skipping:', order_id);
      return json({ success: true, status: 'already_requested', order_id: order.id });
    }

    // ✅ Check n8n URL configured
    const N8N_WEBHOOK_URL = Deno.env.get('N8N_WEBHOOK_URL');
    if (!N8N_WEBHOOK_URL) {
      return json({ error: 'N8N_WEBHOOK_URL not configured in secrets' }, 500);
    }

    // ✅ Set flag BEFORE sending — prevents double-click from firing twice
    await base44.asServiceRole.entities.Order.update(order_id, {
      dhl_request_sent_at: new Date().toISOString(),
      dhl_request_package_size: package_size,
      dhl_request_by: user.email,
    });

    // ✅ Build minimal payload — no sensitive data beyond what n8n needs
    const payload = {
      order_id: order.id,
      invoice_number: order.invoice_number,
      package_size,
      shipping_name: order.shipping_name,
      shipping_address: order.shipping_address,
      shipping_city: order.shipping_city,
      shipping_postal: order.shipping_postal,
      shipping_country: order.shipping_country,
    };

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-n8n-signature': Deno.env.get('N8N_WEBHOOK_SECRET') || '',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('[dhlLabelRequest] n8n failed:', response.status, errText);
      // Clear flag so warehouse can retry
      await base44.asServiceRole.entities.Order.update(order_id, {
        dhl_request_sent_at: null,
      }).catch(() => {});
      return json({ success: false, error: `n8n webhook failed: ${response.status}` }, 500);
    }

    // ✅ Audit log
    await base44.asServiceRole.entities.WarehouseActivityLog.create({
      action_type: 'dhl_label_requested',
      description: `DHL label requested for #${order.invoice_number || order_id.slice(0, 8)} (${package_size})`,
      user_email: user.email,
      order_id: order.id,
    }).catch(err => console.error('[dhlLabelRequest] Audit log failed:', err));

    console.log('[dhlLabelRequest] Success:', order_id, package_size);

    return json({ success: true, message: 'DHL label request sent', order_id: order.id });

  } catch (err) {
    console.error('[dhlLabelRequest] Error:', err);
    return json({ success: false, error: 'Internal server error' }, 500);
  }
});
