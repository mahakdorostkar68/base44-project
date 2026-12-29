import { Router } from 'express';
import { query } from '../db.js';

const router = Router();
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const serializeProduct = (row) => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  categorySlugs: row.category_slugs || [],
  price: Number(row.price),
  compareAtPrice: row.compare_at_price === null ? null : Number(row.compare_at_price),
  rating: Number(row.rating),
  reviewCount: row.review_count,
  material: row.material,
  jewelryType: row.jewelry_type,
  description: row.description,
  details: row.details,
  images: row.images || [],
  sizes: row.sizes || [],
  colors: row.colors || [],
  badge: row.badge,
  inStock: row.in_stock,
  stock: row.stock,
  featured: row.featured,
});

const SORTS = {
  featured: 'featured DESC, id ASC',
  newest: 'created_at DESC, id DESC',
  'price-asc': 'price ASC',
  'price-desc': 'price DESC',
  best: 'review_count DESC, rating DESC',
};

router.get('/categories', ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM categories ORDER BY sort_order ASC');
  res.json(rows.map((r) => ({
    slug: r.slug, name: r.name, tagline: r.tagline, description: r.description, image: r.image,
  })));
}));

router.get('/products/meta', ah(async (req, res) => {
  const { rows } = await query(
    `SELECT DISTINCT material FROM products WHERE material IS NOT NULL ORDER BY material`
  );
  const { rows: types } = await query(
    `SELECT DISTINCT jewelry_type FROM products WHERE jewelry_type IS NOT NULL ORDER BY jewelry_type`
  );
  const { rows: range } = await query('SELECT MIN(price)::int AS min, MAX(price)::int AS max FROM products');
  res.json({
    materials: rows.map((r) => r.material),
    types: types.map((r) => r.jewelry_type),
    priceMin: range[0].min || 0,
    priceMax: range[0].max || 5000,
  });
}));

router.get('/products', ah(async (req, res) => {
  const { category, material, type, minPrice, maxPrice, rating, inStock, q, sort = 'featured' } = req.query;
  const where = [];
  const params = [];

  if (category) { params.push(category); where.push(`$${params.length} = ANY(category_slugs)`); }
  if (material) { params.push(material); where.push(`material = $${params.length}`); }
  if (type) { params.push(type); where.push(`jewelry_type = $${params.length}`); }
  if (minPrice) { params.push(Number(minPrice)); where.push(`price >= $${params.length}`); }
  if (maxPrice) { params.push(Number(maxPrice)); where.push(`price <= $${params.length}`); }
  if (rating) { params.push(Number(rating)); where.push(`rating >= $${params.length}`); }
  if (inStock === 'true') where.push('in_stock = TRUE');
  if (q) {
    params.push(`%${q}%`);
    where.push(`(name ILIKE $${params.length} OR material ILIKE $${params.length} OR jewelry_type ILIKE $${params.length})`);
  }

  const sql = `SELECT * FROM products
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY ${SORTS[sort] || SORTS.featured}
    LIMIT 60`;
  const { rows } = await query(sql, params);
  res.json(rows.map(serializeProduct));
}));

router.get('/products/:slug', ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM products WHERE slug = $1', [req.params.slug]);
  if (!rows.length) return res.status(404).json({ error: 'Product not found' });
  const product = serializeProduct(rows[0]);
  const { rows: reviews } = await query(
    'SELECT author, rating, body, created_at FROM reviews WHERE product_id = $1 ORDER BY created_at DESC LIMIT 8',
    [rows[0].id]
  );
  const { rows: related } = await query(
    `SELECT * FROM products WHERE id <> $1 AND category_slugs && $2 ORDER BY featured DESC, id ASC LIMIT 4`,
    [rows[0].id, rows[0].category_slugs]
  );
  res.json({ ...product, reviews, related: related.map(serializeProduct) });
}));

export default router;
