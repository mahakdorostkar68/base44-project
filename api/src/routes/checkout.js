import { Router } from 'express';
import { query } from '../db.js';
import { currentUser } from '../auth.js';

const router = Router();
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const FREE_SHIPPING_THRESHOLD = 150;
export const SHIPPING_OPTIONS = {
  standard: { label: 'Standard — 4 to 6 working days', price: 12 },
  express: { label: 'Express — 1 to 2 working days', price: 25 },
};

function shippingCost(method, subtotalAfterDiscount) {
  if (method === 'express') return SHIPPING_OPTIONS.express.price;
  return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_OPTIONS.standard.price;
}

async function findDiscount(code) {
  if (!code) return null;
  const { rows } = await query(
    'SELECT * FROM discount_codes WHERE UPPER(code) = UPPER($1) AND active = TRUE', [String(code).trim()]
  );
  return rows[0] || null;
}

function discountAmount(discount, subtotal) {
  if (!discount) return 0;
  if (subtotal < Number(discount.min_subtotal)) return 0;
  const value = Number(discount.value);
  const amount = discount.type === 'percent' ? (subtotal * value) / 100 : value;
  return Math.min(subtotal, Math.round(amount * 100) / 100);
}

router.post('/discounts/validate', ah(async (req, res) => {
  const { code, subtotal = 0 } = req.body || {};
  const discount = await findDiscount(code);
  if (!discount) return res.status(404).json({ error: 'That code is not valid.' });
  const amount = discountAmount(discount, Number(subtotal));
  if (!amount) {
    return res.status(400).json({
      error: `This code applies to orders over $${Number(discount.min_subtotal).toFixed(0)}.`,
    });
  }
  res.json({
    code: discount.code,
    type: discount.type,
    value: Number(discount.value),
    amount,
    label: discount.type === 'percent' ? `${Number(discount.value)}% off` : `$${Number(discount.value)} off`,
  });
}));

router.post('/orders', ah(async (req, res) => {
  const { items = [], customer = {}, shippingMethod = 'standard', discountCode = null, note = '' } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your bag is empty.' });
  }
  const email = String(customer.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (!customer.firstName || !customer.lastName) return res.status(400).json({ error: 'Please enter your name.' });
  if (!customer.address1 || !customer.city || !customer.postalCode || !customer.country) {
    return res.status(400).json({ error: 'Please complete your shipping address.' });
  }

  const slugs = items.map((i) => i.slug);
  const { rows: found } = await query('SELECT * FROM products WHERE slug = ANY($1)', [slugs]);
  const bySlug = new Map(found.map((p) => [p.slug, p]));

  const lines = [];
  for (const item of items) {
    const product = bySlug.get(item.slug);
    const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    if (!product) return res.status(400).json({ error: `A product in your bag is no longer available.` });
    if (!product.in_stock || product.stock < quantity) {
      return res.status(409).json({ error: `${product.name} is no longer available in that quantity.` });
    }
    lines.push({
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      quantity,
      size: item.size || (product.sizes || [])[0] || null,
      color: item.color || null,
      image: (product.images || [])[0] || null,
    });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const discount = await findDiscount(discountCode);
  const discountValue = discountAmount(discount, subtotal);
  const shipping = shippingCost(shippingMethod, subtotal - discountValue);
  const total = Math.round((subtotal - discountValue + shipping) * 100) / 100;

  const session = currentUser(req);
  const number = `AU-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

  const { rows: orderRows } = await query(
    `INSERT INTO orders (number, customer_id, email, first_name, last_name, address1, address2, city,
      postal_code, country, phone, shipping_method, subtotal, shipping, discount_code, discount_amount,
      total, status, note)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,'pending',$18)
     RETURNING *`,
    [number, session?.id || null, email, customer.firstName, customer.lastName, customer.address1,
      customer.address2 || '', customer.city, customer.postalCode, customer.country, customer.phone || '',
      shippingMethod, subtotal, shipping, discount ? discount.code : null, discountValue, total, note]
  );
  const order = orderRows[0];

  for (const line of lines) {
    await query(
      `INSERT INTO order_items (order_id, product_id, name, price, quantity, size, color, image)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [order.id, line.productId, line.name, line.price, line.quantity, line.size, line.color, line.image]
    );
    await query('UPDATE products SET stock = GREATEST(stock - $1, 0), in_stock = (stock - $1) > 0 WHERE id = $2',
      [line.quantity, line.productId]);
  }
  if (discount) await query('UPDATE discount_codes SET uses = uses + 1 WHERE id = $1', [discount.id]);

  res.status(201).json({
    order: {
      number: order.number, email: order.email, firstName: order.first_name, lastName: order.last_name,
      subtotal, shipping, discountAmount: discountValue, discountCode: order.discount_code, total,
      status: order.status, shippingMethod, createdAt: order.created_at,
      items: lines,
      address: {
        address1: order.address1, address2: order.address2, city: order.city,
        postalCode: order.postal_code, country: order.country,
      },
    },
  });
}));

router.get('/orders/:number', ah(async (req, res) => {
  const { rows } = await query('SELECT * FROM orders WHERE number = $1', [req.params.number]);
  if (!rows.length) return res.status(404).json({ error: 'Order not found.' });
  const order = rows[0];
  const session = currentUser(req);
  const emailParam = String(req.query.email || '').toLowerCase();
  const allowed = (session && (session.id === order.customer_id || session.isAdmin)) ||
    (emailParam && emailParam === order.email);
  if (!allowed) return res.status(403).json({ error: 'This order is not available.' });

  const { rows: items } = await query('SELECT * FROM order_items WHERE order_id = $1', [order.id]);
  res.json({
    number: order.number, email: order.email, firstName: order.first_name, lastName: order.last_name,
    subtotal: Number(order.subtotal), shipping: Number(order.shipping),
    discountAmount: Number(order.discount_amount), discountCode: order.discount_code,
    total: Number(order.total), status: order.status, shippingMethod: order.shipping_method,
    createdAt: order.created_at,
    address: {
      address1: order.address1, address2: order.address2, city: order.city,
      postalCode: order.postal_code, country: order.country,
    },
    items: items.map((i) => ({
      name: i.name, price: Number(i.price), quantity: i.quantity, size: i.size, color: i.color, image: i.image,
    })),
  });
}));

export default router;
