import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { dateShort, money } from '../lib/format';
import { useAuth } from '../context/AuthContext';

export default function Account() {
  const { user, loading, login, register, logout } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.myOrders().then(setOrders).catch(() => setOrders([]));
  }, [user]);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'login') await login({ email: form.email, password: form.password });
      else await register(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="spinner" />;

  if (user) {
    return (
      <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 110px)' }}>
        <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
          <span className="eyebrow">Your account</span>
          <h1 className="h2">Good to see you, {user.firstName || 'friend'}</h1>
        </div>

        <div className="account" style={{ gridTemplateColumns: '1fr', maxWidth: 860 }}>
          <div className="account__card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <p className="tiny muted">Signed in as</p>
                <p style={{ fontSize: 15 }}>{user.email}</p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {user.isAdmin && <Link to="/admin" className="btn btn--outline btn--sm">Admin</Link>}
                <Link to="/wishlist" className="btn btn--outline btn--sm">Wishlist</Link>
                <button type="button" className="btn btn--outline btn--sm" onClick={logout}>Sign out</button>
              </div>
            </div>
          </div>

          <div className="account__card">
            <h3 className="h3" style={{ marginBottom: 16 }}>Order history</h3>
            {orders.length === 0 ? (
              <div>
                <p className="muted small" style={{ marginBottom: 16 }}>You have not placed an order yet.</p>
                <Link to="/shop" className="btn btn--ink btn--sm">Explore the collection</Link>
              </div>
            ) : (
              orders.map((o) => (
                <div className="order-row" key={o.number}>
                  <div>
                    <p style={{ fontFamily: 'var(--serif)', fontSize: 16 }}>{o.number}</p>
                    <p className="small muted">{dateShort(o.createdAt)}</p>
                  </div>
                  <span className={`status-pill status-pill--${o.status}`}>{o.status}</span>
                  <span className="small">{money(o.total)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 110px)' }}>
      <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
        <span className="eyebrow">Client account</span>
        <h1 className="h2">Your Aurelia</h1>
      </div>

      <div className="account">
        <div className="account__card">
          <div className="account__tabs">
            <button type="button" className={`account__tab ${mode === 'login' ? 'is-on' : ''}`} onClick={() => setMode('login')}>Sign in</button>
            <button type="button" className={`account__tab ${mode === 'register' ? 'is-on' : ''}`} onClick={() => setMode('register')}>Create account</button>
          </div>
          {error && <div className="alert">{error}</div>}
          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="grid-2">
                <label className="field">
                  <span className="field__label">First name</span>
                  <input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} autoComplete="given-name" />
                </label>
                <label className="field">
                  <span className="field__label">Last name</span>
                  <input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} autoComplete="family-name" />
                </label>
              </div>
            )}
            <label className="field">
              <span className="field__label">Email address</span>
              <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
            </label>
            <label className="field">
              <span className="field__label">Password</span>
              <input className="input" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            </label>
            <button type="submit" className="btn btn--ink btn--block" disabled={busy}>
              {busy ? 'One moment…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>

        <div className="account__card">
          <h3 className="h3" style={{ marginBottom: 12 }}>The privileges of an account</h3>
          <p className="small muted" style={{ lineHeight: 1.9 }}>
            A saved wishlist that follows you between devices.<br />
            Early access to collections before they are announced.<br />
            Complimentary engraving on your first order.<br />
            A record of every piece you have bought from us.
          </p>
          <hr className="rule" style={{ margin: '22px 0' }} />
          <p className="tiny muted">Client care</p>
          <p className="small" style={{ marginTop: 6 }}>
            <a href="mailto:care@aurelia.com" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>care@aurelia.com</a>
            <br />Monday to Saturday, 9am – 6pm CET
          </p>
        </div>
      </div>
    </div>
  );
}
