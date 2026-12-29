import { query } from './db.js';
import { categories, products, discounts } from './seedData.js';
import { hashPassword } from './auth.js';

const REVIEW_SNIPPETS = [
  ['Isabella M.', 5, 'Even more beautiful in person. The finish is flawless and it arrived in the loveliest box.'],
  ['Charlotte D.', 5, 'Wear it every day. Still looks as new as the first morning.'],
  ['Amelia R.', 4, 'Delicate and beautifully made. Slightly smaller than I expected, which I now prefer.'],
  ['Sofia L.', 5, 'The perfect anniversary gift. My husband has excellent taste, apparently.'],
];

/** Idempotent seed — only fills empty tables. */
export async function seed() {
  const { rows } = await query('SELECT COUNT(*)::int AS n FROM products');
  if (rows[0].n > 0) return;

  for (const c of categories) {
    await query(
      `INSERT INTO categories (slug, name, tagline, description, image, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (slug) DO NOTHING`,
      [c.slug, c.name, c.tagline, c.description, c.image, c.sort_order]
    );
  }

  for (const p of products) {
    const { rows: inserted } = await query(
      `INSERT INTO products (slug, name, category_slugs, price, compare_at_price, rating, review_count,
        material, jewelry_type, description, details, images, sizes, colors, badge, in_stock, stock, featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
       RETURNING id`,
      [p.slug, p.name, p.category_slugs, p.price, p.compare_at_price, p.rating, p.review_count,
        p.material, p.jewelry_type, p.description, p.details, p.images, p.sizes,
        JSON.stringify(p.colors || []), p.badge, p.stock > 0, p.stock, p.featured]
    );
    const id = inserted[0].id;
    for (const [author, rating, body] of REVIEW_SNIPPETS.slice(0, 2 + (id % 3))) {
      await query('INSERT INTO reviews (product_id, author, rating, body) VALUES ($1,$2,$3,$4)', [id, author, rating, body]);
    }
  }

  for (const d of discounts) {
    await query(
      `INSERT INTO discount_codes (code, type, value, min_subtotal, active)
       VALUES ($1,$2,$3,$4,$5) ON CONFLICT (code) DO NOTHING`,
      [d.code, d.type, d.value, d.min_subtotal, d.active]
    );
  }

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@aurelia.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Aurelia2024!';
  await query(
    `INSERT INTO customers (email, password_hash, first_name, last_name, is_admin)
     VALUES ($1,$2,$3,$4,TRUE) ON CONFLICT (email) DO NOTHING`,
    [adminEmail.toLowerCase(), hashPassword(adminPassword), 'Aurelia', 'Atelier']
  );

  console.log('[api] seed complete');
}
