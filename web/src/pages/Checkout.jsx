import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { money } from '../lib/format';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { IconLock } from '../components/Icons';

const COUNTRIES = ['United States', 'United Kingdom', 'Netherlands', 'France', 'Germany', 'Italy', 'Spain', 'Belgium', 'Canada', 'Australia', 'Japan'];

const SHIPPING = {
  standard: { label: 'Standard', sub: '4–6 working days', price: 12 },
  express: { label: 'Express', sub: '1–2 working days', price: 25 },
};

export default function Checkout() {
  const { cart, cartSubtotal, clearCart } = useStore();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address1: '', address2: '',
    city: '', postalCode: '', country: 'United States', phone: '',
  });
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [discount, setDiscount] = useState(null);
  const [discountInput, setDiscountInput] = useState('');
  const [discountError, setDiscountError] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        email: f.email || user.email || '',
        firstName: f.firstName || user.firstName || '',
        lastName: f.lastName || user.lastName || '',
      }));
    }
  }, [user]);

  const shipping = useMemo(() => {
    if (shippingMethod === 'express') return SHIPPING.express.price;
    const afterDiscount = cartSubtotal - (discount?.amount || 0);
    return afterDiscount >= 150 ? 0 : SHIPPING.standard.price;
  }, [shippingMethod, cartSubtotal, discount]);

  const total = Math.max(0, cartSubtotal - (discount?.amount || 0)) + shipping;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const applyDiscount = async (event) => {
    event.preventDefault();
    setDiscountError('');
    try {
      const result = await api.validateDiscount({ code: discountInput.trim(), subtotal: cartSubtotal });
      setDiscount(result);
    } catch (err) {
      setDiscount(null);
      setDiscountError(err.message);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { order } = await api.createOrder({
        items: cart.map((i) => ({ slug: i.slug, quantity: i.quantity, size: i.size, color: i.color })),
        customer: form,
        shippingMethod,
        discountCode: discount?.code || null,
      });
      clearCart();
      navigate(`/order/${order.number}?email=${encodeURIComponent(form.email)}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingBlock: 80 }}>
        <div className="empty-state">
          <h3 className="h3">There is nothing to check out</h3>
          <p>Add a piece to your bag to continue.</p>
          <Link to="/shop" className="btn btn--ink">Explore the collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlock: 'clamp(28px, 4vw, 48px) clamp(56px, 8vw, 110px)' }}>
      <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
        <span className="eyebrow">Secure checkout</span>
        <h1 className="h2">Almost yours</h1>
      </div>

      <form className="checkout" onSubmit={submit} style={{ marginTop: 30 }}>
        <div>
          {error && <div className="alert">{error}</div>}

          <section className="checkout__step">
            <h3><b>1</b> Contact</h3>
            <label className="field">
              <span className="field__label">Email address</span>
              <input className="input" type="email" required value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
            <label className="field">
              <span className="field__label">Phone (optional)</span>
              <input className="input" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
          </section>

          <section className="checkout__step">
            <h3><b>2</b> Shipping address</h3>
            <div className="grid-2">
              <label className="field">
                <span className="field__label">First name</span>
                <input className="input" required value={form.firstName} onChange={set('firstName')} autoComplete="given-name" />
              </label>
              <label className="field">
                <span className="field__label">Last name</span>
                <input className="input" required value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
              </label>
            </div>
            <label className="field">
              <span className="field__label">Address</span>
              <input className="input" required value={form.address1} onChange={set('address1')} autoComplete="address-line1" />
            </label>
            <label className="field">
              <span className="field__label">Apartment, suite (optional)</span>
              <input className="input" value={form.address2} onChange={set('address2')} autoComplete="address-line2" />
            </label>
            <div className="grid-2">
              <label className="field">
                <span className="field__label">City</span>
                <input className="input" required value={form.city} onChange={set('city')} autoComplete="address-level2" />
              </label>
              <label className="field">
                <span className="field__label">Postal code</span>
                <input className="input" required value={form.postalCode} onChange={set('postalCode')} autoComplete="postal-code" />
              </label>
            </div>
            <label className="field">
              <span className="field__label">Country</span>
              <select className="select" value={form.country} onChange={set('country')} autoComplete="country-name">
                {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </section>

          <section className="checkout__step">
            <h3><b>3</b> Delivery</h3>
            {Object.entries(SHIPPING).map(([key, option]) => (
              <label className={`radio-card ${shippingMethod === key ? 'is-on' : ''}`} key={key}>
                <input
                  type="radio"
                  name="shipping"
                  value={key}
                  checked={shippingMethod === key}
                  onChange={() => setShippingMethod(key)}
                />
                <span className="radio-card__main">
                  {option.label}
                  <span className="radio-card__sub" style={{ display: 'block' }}>{option.sub}</span>
                </span>
                <span className="radio-card__price">
                  {key === 'standard' && cartSubtotal - (discount?.amount || 0) >= 150 ? 'Complimentary' : money(option.price)}
                </span>
              </label>
            ))}
          </section>

          <section className="checkout__step">
            <h3><b>4</b> Payment</h3>
            <div className="demo-note">
              <strong style={{ color: 'var(--ink)' }}>Demo checkout.</strong> No payment is taken and no card
              details are collected. This storefront is not connected to a live payment provider — connect
              Stripe or PayPal to take real payments.
            </div>
          </section>

          <button type="submit" className="btn btn--gold btn--block" disabled={submitting}>
            {submitting ? 'Placing order…' : `Place order · ${money(total)}`}
          </button>
          <p className="form-note" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <IconLock style={{ width: 13, height: 13 }} /> Secure, encrypted checkout. You will receive a confirmation email.
          </p>
        </div>

        <aside className="summary">
          <h3>Order summary</h3>
          {cart.map((item) => (
            <div className="order-line" key={`${item.slug}-${item.size}-${item.color}`}>
              <img src={item.image} alt="" />
              <div>
                <p className="order-line__name">{item.name}</p>
                <p className="order-line__meta">
                  {[item.size && `Size ${item.size}`, item.color, `Qty ${item.quantity}`].filter(Boolean).join(' · ')}
                </p>
              </div>
              <span className="small">{money(item.price * item.quantity)}</span>
            </div>
          ))}

          <div style={{ marginTop: 18 }}>
            {discount ? (
              <p className="discount-ok">
                <span>{discount.code} — {discount.label}</span>
                <button type="button" onClick={() => { setDiscount(null); setDiscountInput(''); }}>Remove</button>
              </p>
            ) : (
              <div className="discount-form">
                <input
                  className="input"
                  placeholder="Discount code"
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') applyDiscount(e); }}
                  aria-label="Discount code"
                />
                <button type="button" className="btn btn--outline btn--sm" onClick={applyDiscount}>Apply</button>
              </div>
            )}
            {discountError && <p className="field__error">{discountError}</p>}
          </div>

          <div className="summary__row" style={{ marginTop: 12 }}><span>Subtotal</span><span>{money(cartSubtotal)}</span></div>
          {discount && <div className="summary__row"><span>Discount</span><span>−{money(discount.amount)}</span></div>}
          <div className="summary__row"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : money(shipping)}</span></div>
          <div className="summary__row summary__row--total"><span>Total</span><span>{money(total)}</span></div>
          <p className="summary__note">Prices include applicable taxes. Duties are included for the EU, UK and US.</p>
        </aside>
      </form>
    </div>
  );
}
