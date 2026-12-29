import { Router } from 'express';
import { query } from '../db.js';
import { requireAdmin } from '../auth.js';

const router = Router();
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const toProduct = (b, existing = {}) => {
  const num = (v, fallback = null) => (v === '' || v === null || v === undefined ? fallback : Number(v));
  return {
    slug: (b.slug || existing.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, ''),
    name: b.name ?? existing.name,
    category_slugs: b.categorySlugs ?? existing.category_slugs ?? [],
    price: num(b.price, existing.price),
    compare_at_price: num(b.compareAtPrice, existing.compare_at_price),
    material: b.material ?? existing.material ?? '',
    jewelry_type: b.jewelryType ?? existing.jewelry_type ?? '',
    description: b.description ?? existing.description ?? '',
    details: b.details ?? existing.details ?? '',
    images: b.images ?? existing.images ?? [],
    sizes: b.sizes ?? existing.sizes ?? [],
    colors: b.colors ?? existing.colors ?? [],
    badge: b.badge ?? existing.badge ?? null,
    stock: num(b.stock, existing.stock ?? 0),
    featured: b.featured ?? existing.featured ?? false,
    rating: num(b.rating, existing.rating ?? 5),
    review_count: num(b.reviewCount, existing.review_count ?? 0),
  };
};

router.get('/admin/stats', requireAdmin, ah(async (req, res) => {
  const [products, orders, revenue, subscribers, pending, customers] = await Promise.all([
    query('SELECT COUNT(*)::int AS n FROM products'),
    query('SELECT COUNT(*)::int AS n FROM orders'),
    query("SELECT COALESCE(SUM(total),0)::float AS n FROM orders WHERE status <> 'cancelled'"),
    query('SELECT COUNT(*)::int AS n FROM newsletter_subscribers'),
    query("SELECT COUNT(*)::int AS n FROM orders WHERE status = 'pending'"),
    query('SELECT COUNT(*)::int AS n FROM customers WHERE is_admin = FALSE'),
  ]);
  const { rows: recent } = await query(
    `SELECT o.number, o.email, o.total, o.status, o.created_at,
       (SELECT COUNT(*)::int FROM order_items i WHERE i.order_id = o.id) AS items
     FROM orders o ORDER BY o.created_at DESC LIMIT 6`
  );
  const { rows: lowStock } = await query(
    'SELECT slug, name, stock FROM products WHERE stock <= 6 ORDER BY stock ASC LIMIT 6'
  );
  res.json({
    products: products.rows[0].n,
    orders: orders.rows[0].n,
    revenue: revenue.rows[0].n,
    subscribers: subscribers.rows[0].n,
    pending: pending.rows[0].n,
    customers: customers.rows[0].n,
    recent: recent.map((r) => ({
      number: r.number, email: r.email, total: Number(r.total), status: r.status,
      createdAt: r.created_at, items: r.items,
    })),
    lowStock,
  });
}));

/* ------------------------------- products ------------------------------- */
router.get('/admin/products', requireAdmin, ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM products ORDER BY id ASC');
  res.json(rows.map((r) => ({
    id: r.id, slug: r.slug, name: r.name, price: Number(r.price),
    compareAtPrice: r.compare_at_price === null ? null : Number(r.compare_at_price),
    stock: r.stock, categorySlugs: r.category_slugs, badge: r.badge,
    images: r.images, material: r.material, featured: r.featured, inStock: r.in_stock,
  })));
}));

router.post('/admin/products', requireAdmin, ah(async (req, res) => {
  const p = toProduct(req.body || {});
  if (!p.slug || !p.name || !p.price) return res.status(400).json({ error: 'Name, slug and price are required.' });
  const { rows } = await query(
    `INSERT INTO products (slug, name, category_slugs, price, compare_at_price, material, jewelry_type,
      description, details, images, sizes, colors, badge, stock, in_stock, featured, rating, review_count)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18) RETURNING id`,
    [p.slug, p.name, p.category_slugs, p.price, p.compare_at_price, p.material, p.jewelry_type,
      p.description, p.details, p.images, p.sizes, JSON.stringify(p.colors), p.badge, p.stock,
      p.stock > 0, p.featured, p.rating, p.review_count]
  );
  res.status(201).json({ id: rows[0].id });
}));

router.patch('/admin/products/:id', requireAdmin, ah(async (req, res) => {
  const { rows: existingRows } = await query('SELECT * FROM products WHERE id = $1', [req.params.id]);
  if (!existingRows.length) return res.status(404).json({ error: 'Product not found' });
  const p = toProduct(req.body || {}, existingRows[0]);
  await query(
    `UPDATE products SET slug=$2, name=$3, category_slugs=$4, price=$5, compare_at_price=$6, material=$7,
      jewelry_type=$8, description=$9, details=$10, images=$11, sizes=$12, colors=$13, badge=$14,
      stock=$15, in_stock=$16, featured=$17, rating=$18, review_count=$19 WHERE id=$1`,
    [req.params.id, p.slug, p.name, p.category_slugs, p.price, p.compare_at_price, p.material,
      p.jewelry_type, p.description, p.details, p.images, p.sizes, JSON.stringify(p.colors), p.badge,
      p.stock, p.stock > 0, p.featured, p.rating, p.review_count]
  );
  res.json({ ok: true });
}));

router.delete('/admin/products/:id', requireAdmin, ah(async (req, res) => {
  await query('DELETE FROM products WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ------------------------------ categories ------------------------------ */
router.get('/admin/categories', requireAdmin, ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM categories ORDER BY sort_order ASC');
  res.json(rows);
}));

router.post('/admin/categories', requireAdmin, ah(async (req, res) => {
  const { slug, name, tagline = '', description = '', image = '', sortOrder = 99 } = req.body || {};
  if (!slug || !name) return res.status(400).json({ error: 'Slug and name are required.' });
  const { rows } = await query(
    `INSERT INTO categories (slug, name, tagline, description, image, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`,
    [slug.toLowerCase(), name, tagline, description, image, sortOrder]
  );
  res.status(201).json({ id: rows[0].id });
}));

router.patch('/admin/categories/:id', requireAdmin, ah(async (req, res) => {
  const { name, tagline, description, image, sortOrder } = req.body || {};
  await query(
    `UPDATE categories SET name = COALESCE($2,name), tagline = COALESCE($3,tagline),
      description = COALESCE($4,description), image = COALESCE($5,image),
      sort_order = COALESCE($6,sort_order) WHERE id = $1`,
    [req.params.id, name, tagline, description, image, sortOrder]
  );
  res.json({ ok: true });
}));

router.delete('/admin/categories/:id', requireAdmin, ah(async (req, res) => {
  await query('DELETE FROM categories WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* -------------------------------- orders -------------------------------- */
router.get('/admin/orders', requireAdmin, ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 100');
  const { rows: items } = await query('SELECT * FROM order_items');
  const grouped = items.reduce((acc, i) => {
    (acc[i.order_id] ||= []).push({ name: i.name, quantity: i.quantity, price: Number(i.price), size: i.size });
    return acc;
  }, {});
  res.json(rows.map((o) => ({
    id: o.id, number: o.number, email: o.email, firstName: o.first_name, lastName: o.last_name,
    total: Number(o.total), status: o.status, createdAt: o.created_at, items: grouped[o.id] || [],
    address: `${o.address1}, ${o.city} ${o.postal_code}, ${o.country}`,
  })));
}));

router.patch('/admin/orders/:id', requireAdmin, ah(async (req, res) => {
  const allowed = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const { status } = req.body || {};
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Unknown status.' });
  await query('UPDATE orders SET status = $2 WHERE id = $1', [req.params.id, status]);
  res.json({ ok: true });
}));

/* ------------------------------- discounts ------------------------------ */
router.get('/admin/discounts', requireAdmin, ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM discount_codes ORDER BY id ASC');
  res.json(rows.map((d) => ({
    id: d.id, code: d.code, type: d.type, value: Number(d.value),
    minSubtotal: Number(d.min_subtotal), active: d.active, uses: d.uses,
  })));
}));

router.post('/admin/discounts', requireAdmin, ah(async (req, res) => {
  const { code, type = 'percent', value, minSubtotal = 0, active = true } = req.body || {};
  if (!code || !value) return res.status(400).json({ error: 'Code and value are required.' });
  try {
    await query(
      'INSERT INTO discount_codes (code, type, value, min_subtotal, active) VALUES ($1,$2,$3,$4,$5)',
      [String(code).toUpperCase(), type, value, minSubtotal, active]
    );
  } catch {
    return res.status(409).json({ error: 'That code already exists.' });
  }
  res.status(201).json({ ok: true });
}));

router.patch('/admin/discounts/:id', requireAdmin, ah(async (req, res) => {
  const { active } = req.body || {};
  await query('UPDATE discount_codes SET active = COALESCE($2, active) WHERE id = $1', [req.params.id, active]);
  res.json({ ok: true });
}));

router.delete('/admin/discounts/:id', requireAdmin, ah(async (req, res) => {
  await query('DELETE FROM discount_codes WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ------------------------------ subscribers ----------------------------- */
router.get('/admin/subscribers', requireAdmin, ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM newsletter_subscribers ORDER BY created_at DESC');
  res.json(rows.map((r) => ({ id: r.id, email: r.email, createdAt: r.created_at })));
}));

router.get('/admin/customers', requireAdmin, ah(async (req, res) => {
  const { rows } = await query(
    'SELECT id, email, first_name, last_name, created_at FROM customers WHERE is_admin = FALSE ORDER BY created_at DESC'
  );
  res.json(rows.map((r) => ({
    id: r.id, email: r.email, name: `${r.first_name || ''} ${r.last_name || ''}`.trim(), createdAt: r.created_at,
  })));
}));

export default router;
