import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

function json(data, status = 200) {
  return Response.json(data, { status });
}

async function getBase44AndUser(req) {
  const base44 = createClientFromRequest(req);
  let user = null;
  try { user = await base44.auth.me(); } catch {}
  return { base44, user };
}

async function requireAuth(req) {
  const { base44, user } = await getBase44AndUser(req);
  if (!user?.email) return { base44, user: null, error: json({ error: 'Unauthorized' }, 401) };
  return { base44, user, error: null };
}

function getUserRole(user: any): string {
  if (!user) return 'guest';
  if (user._app_role === 'hiimneo') return 'hiimneo';
  if (user._app_role === 'admin') return 'admin';
  if (user?.is_warehouse_manager) return 'warehouse';
  return 'user';
}

function requireRole(user, allowedRoles = []) {
  const userRole = getUserRole(user);
  if (!allowedRoles.includes(userRole)) return { role: userRole, error: json({ error: 'Forbidden' }, 403) };
  return { role: userRole, error: null };
}

async function requireAuthAndRole(req, allowedRoles = []) {
  const authResult = await requireAuth(req);
  if (authResult.error) return authResult;
  const roleResult = requireRole(authResult.user, allowedRoles);
  if (roleResult.error) return { ...authResult, error: roleResult.error };
  return { ...authResult, role: roleResult.role, error: null };
}

function validateRequired(data, requiredFields = []) {
  const missing = requiredFields.filter(field => !data?.[field]);
  if (missing.length > 0) return { valid: false, error: json({ error: `Missing required fields: ${missing.join(', ')}` }, 400) };
  return { valid: true, error: null };
}

Deno.serve(async (req) => {
  try {
    const { base44, user, error } = await requireAuthAndRole(req, ['hiimneo', 'admin', 'warehouse']);
    if (error) return error;

    const data = await req.json();

    const validation = validateRequired(data, ['name', 'price', 'category']);
    if (!validation.valid) return validation.error;

    const productData = {
      name: data.name?.trim(),
      name_de: data.name_de?.trim() || '',
      name_da: data.name_da?.trim() || '',
      description: data.description?.trim() || '',
      price: parseFloat(data.price) || 0,
      stock: parseInt(data.stock) || 0,
      // weight_grams removed
      image_url: data.image_url?.trim() || '',
      category: Array.isArray(data.category) ? data.category : [data.category],
      material: Array.isArray(data.material) ? data.material : [],
      hypoallergenic: data.hypoallergenic !== false,
      number_of_units: parseInt(data.number_of_units) || 1,
      wire_thickness: Array.isArray(data.wire_thickness) ? data.wire_thickness : [],
      ball_size: Array.isArray(data.ball_size) ? data.ball_size : [],
      diameter: Array.isArray(data.diameter) ? data.diameter : [],
      length: Array.isArray(data.length) ? data.length : [],
      product_type: data.product_type || '',
      closure_type: data.closure_type || '',
      stone_type: data.stone_type || '',
      color: Array.isArray(data.color) ? data.color : [],
      ball_stone_color: Array.isArray(data.ball_stone_color) ? data.ball_stone_color : [],
      piercing_location: Array.isArray(data.piercing_location) ? data.piercing_location : [],
      location: Array.isArray(data.location) ? data.location : [],
      featured: data.featured || false,
      variants: Array.isArray(data.variants) ? data.variants : [],
      created_by: user.email,
    };

    if (productData.price < 0) return json({ error: 'Price cannot be negative' }, 400);
    if (productData.stock < 0) return json({ error: 'Stock cannot be negative' }, 400);

    const product = await base44.asServiceRole.entities.Product.create(productData);

    await base44.asServiceRole.entities.WarehouseActivityLog.create({
      action_type: 'product_created',
      description: `Created product: ${product.name}`,
      user_email: user.email,
      product_id: product.id,
      product_name: product.name,
      details: { product_id: product.id },
    });

    return json({ success: true, product, message: 'Product created successfully' });

  } catch (error) {
    console.error('Create product error:', error);
    return json({ error: error.message }, 500);
  }
});
