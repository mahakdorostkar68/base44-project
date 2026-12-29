import { Router } from 'express';
import { query } from '../db.js';
import {
  hashPassword, verifyPassword, setSession, clearSession, currentUser, requireAuth,
} from '../auth.js';
import { serializeProduct } from './catalog.js';

const router = Router();
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const publicUser = (row) => ({
  id: row.id, email: row.email, firstName: row.first_name, lastName: row.last_name, isAdmin: row.is_admin,
});

router.post('/auth/register', ah(async (req, res) => {
  const { email, password, firstName = '', lastName = '' } = req.body || {};
  if (!EMAIL_RE.test(String(email || ''))) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (String(password || '').length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  const existing = await query('SELECT id FROM customers WHERE email = $1', [String(email).toLowerCase()]);
  if (existing.rows.length) return res.status(409).json({ error: 'An account with this email already exists.' });

  const { rows } = await query(
    `INSERT INTO customers (email, password_hash, first_name, last_name)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [String(email).toLowerCase(), hashPassword(password), firstName, lastName]
  );
  const user = publicUser(rows[0]);
  setSession(res, { sub: user.id, email: user.email, isAdmin: user.isAdmin, name: user.firstName });
  res.status(201).json({ user });
}));

router.post('/auth/login', ah(async (req, res) => {
  const { email, password } = req.body || {};
  const { rows } = await query('SELECT * FROM customers WHERE email = $1', [String(email || '').toLowerCase()]);
  if (!rows.length || !verifyPassword(password, rows[0].password_hash)) {
    return res.status(401).json({ error: 'That email and password combination is not recognised.' });
  }
  const user = publicUser(rows[0]);
  setSession(res, { sub: user.id, email: user.email, isAdmin: user.isAdmin, name: user.firstName });
  res.json({ user });
}));

router.post('/auth/logout', (req, res) => {
  clearSession(res);
  res.json({ ok: true });
});

router.get('/auth/me', ah(async (req, res) => {
  const session = currentUser(req);
  if (!session) return res.json({ user: null });
  const { rows } = await query('SELECT * FROM customers WHERE id = $1', [session.id]);
  if (!rows.length) return res.json({ user: null });
  res.json({ user: publicUser(rows[0]) });
}));

router.get('/account/orders', requireAuth, ah(async (req, res) => {
  const { rows } = await query(
    'SELECT * FROM orders WHERE customer_id = $1 ORDER BY created_at DESC LIMIT 30', [req.user.id]
  );
  res.json(rows.map((o) => ({
    number: o.number, total: Number(o.total), status: o.status, createdAt: o.created_at,
  })));
}));

router.get('/wishlist', requireAuth, ah(async (req, res) => {
  const { rows } = await query(
    `SELECT p.* FROM wishlist_items w JOIN products p ON p.id = w.product_id
     WHERE w.customer_id = $1 ORDER BY w.created_at DESC`, [req.user.id]
  );
  res.json(rows.map(serializeProduct));
}));

router.post('/wishlist', requireAuth, ah(async (req, res) => {
  const { slug } = req.body || {};
  const { rows } = await query('SELECT id FROM products WHERE slug = $1', [slug]);
  if (!rows.length) return res.status(404).json({ error: 'Product not found' });
  await query(
    'INSERT INTO wishlist_items (customer_id, product_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
    [req.user.id, rows[0].id]
  );
  res.status(201).json({ ok: true });
}));

router.delete('/wishlist/:slug', requireAuth, ah(async (req, res) => {
  await query(
    `DELETE FROM wishlist_items w USING products p
     WHERE w.product_id = p.id AND p.slug = $1 AND w.customer_id = $2`,
    [req.params.slug, req.user.id]
  );
  res.json({ ok: true });
}));

router.post('/newsletter', ah(async (req, res) => {
  const email = String((req.body || {}).email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  const existing = await query('SELECT id FROM newsletter_subscribers WHERE email = $1', [email]);
  if (existing.rows.length) return res.status(409).json({ error: 'You are already on the list.' });
  await query('INSERT INTO newsletter_subscribers (email) VALUES ($1)', [email]);
  res.status(201).json({ ok: true });
}));

router.post('/contact', ah(async (req, res) => {
  const { name = '', email, subject = '', message } = req.body || {};
  if (!EMAIL_RE.test(String(email || ''))) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (String(message || '').trim().length < 10) return res.status(400).json({ error: 'Please tell us a little more.' });
  await query(
    'INSERT INTO contact_messages (name, email, subject, message) VALUES ($1,$2,$3,$4)',
    [String(name).slice(0, 120), String(email).toLowerCase(), String(subject).slice(0, 160), String(message).slice(0, 4000)]
  );
  res.status(201).json({ ok: true });
}));

export default router;
