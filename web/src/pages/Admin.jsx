import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { dateShort, money } from '../lib/format';
import { useAuth } from '../context/AuthContext';

const TABS = [
  ['overview', 'Overview'],
  ['products', 'Products'],
  ['orders', 'Orders'],
  ['discounts', 'Discounts'],
  ['subscribers', 'Subscribers'],
  ['customers', 'Customers'],
];

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const emptyProduct = {
  name: '', slug: '', price: '', compareAtPrice: '', stock: 10, material: '', jewelryType: 'Ring',
  badge: '', categorySlugs: 'rings', images: '/images/p-solitaire-ring.jpg', sizes: '5,6,7,8,9',
  description: '', details: '', featured: false,
};

function useFetch(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(() => {
    api.get(path).then(setData).catch((err) => setError(err.message));
  }, [path]);
  useEffect(load, [load]);
  return { data, error, reload: load, setData };
}

function Overview() {
  const { data } = useFetch('/admin/stats');
  if (!data) return <div className="spinner" />;
  return (
    <>
      <div className="stat-grid">
        {[
          ['Revenue', money(data.revenue)],
          ['Orders', data.orders],
          ['Products', data.products],
          ['Subscribers', data.subscribers],
        ].map(([label, value]) => (
          <div className="stat" key={label}>
            <p className="stat__label">{label}</p>
            <p className="stat__value">{value}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div>
          <h3 className="tiny muted" style={{ marginBottom: 10 }}>Recent orders</h3>
          <table className="table">
            <thead><tr><th>Order</th><th>Client</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {data.recent.map((o) => (
                <tr key={o.number}>
                  <td>{o.number}</td>
                  <td>{o.email}</td>
                  <td>{money(o.total)}</td>
                  <td><span className={`status-pill status-pill--${o.status}`}>{o.status}</span></td>
                </tr>
              ))}
              {data.recent.length === 0 && <tr><td colSpan={4} className="muted">No orders yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="tiny muted" style={{ marginBottom: 10 }}>Low stock</h3>
          <table className="table">
            <thead><tr><th>Piece</th><th>Left</th></tr></thead>
            <tbody>
              {data.lowStock.map((p) => (
                <tr key={p.slug}><td>{p.name}</td><td>{p.stock}</td></tr>
              ))}
              {data.lowStock.length === 0 && <tr><td colSpan={2} className="muted">Everything is stocked.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function Products() {
  const { data, reload } = useFetch('/admin/products');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState('');

  const startNew = () => { setForm(emptyProduct); setEditing('new'); setError(''); };
  const startEdit = (p) => {
    setForm({
      ...p,
      compareAtPrice: p.compareAtPrice || '',
      categorySlugs: (p.categorySlugs || []).join(','),
      images: (p.images || []).join(','),
      sizes: (p.images ? p.sizes || [] : []).join(','),
    });
    setEditing(p.id);
    setError('');
  };

  const save = async (event) => {
    event.preventDefault();
    setError('');
    const payload = {
      name: form.name,
      slug: form.slug || form.name,
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
      stock: Number(form.stock),
      material: form.material,
      jewelryType: form.jewelryType,
      badge: form.badge || null,
      featured: Boolean(form.featured),
      description: form.description,
      details: form.details,
      categorySlugs: String(form.categorySlugs).split(',').map((s) => s.trim()).filter(Boolean),
      images: String(form.images).split(',').map((s) => s.trim()).filter(Boolean),
      sizes: String(form.sizes).split(',').map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editing === 'new') await api.post('/admin/products', payload);
      else await api.patch(`/admin/products/${editing}`, payload);
      setEditing(null);
      reload();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    await api.del(`/admin/products/${id}`).catch(() => {});
    reload();
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  return (
    <>
      <div className="admin__head">
        <h2 className="h3">Products</h2>
        <button type="button" className="btn btn--ink btn--sm" onClick={startNew}>New product</button>
      </div>

      {editing && (
        <form className="account__card" style={{ marginBottom: 20 }} onSubmit={save}>
          <div className="admin__head" style={{ marginBottom: 16 }}>
            <h3 className="h3" style={{ fontSize: 18 }}>{editing === 'new' ? 'New product' : 'Edit product'}</h3>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => setEditing(null)}>Cancel</button>
          </div>
          {error && <div className="alert">{error}</div>}
          <div className="admin-form">
            <label className="field">
              <span className="field__label">Name</span>
              <input className="input" required value={form.name} onChange={set('name')} />
            </label>
            <label className="field">
              <span className="field__label">Slug</span>
              <input className="input" value={form.slug} onChange={set('slug')} placeholder="classic-solitaire-ring" />
            </label>
            <label className="field">
              <span className="field__label">Price (USD)</span>
              <input className="input" type="number" min="0" step="1" required value={form.price} onChange={set('price')} />
            </label>
            <label className="field">
              <span className="field__label">Compare-at price</span>
              <input className="input" type="number" min="0" step="1" value={form.compareAtPrice} onChange={set('compareAtPrice')} />
            </label>
            <label className="field">
              <span className="field__label">Stock</span>
              <input className="input" type="number" min="0" value={form.stock} onChange={set('stock')} />
            </label>
            <label className="field">
              <span className="field__label">Badge (Bestseller / New)</span>
              <input className="input" value={form.badge || ''} onChange={set('badge')} />
            </label>
            <label className="field">
              <span className="field__label">Material</span>
              <input className="input" value={form.material} onChange={set('material')} />
            </label>
            <label className="field">
              <span className="field__label">Jewelry type</span>
              <select className="select" value={form.jewelryType} onChange={set('jewelryType')}>
                {['Ring', 'Necklace', 'Earrings', 'Bracelet', 'Anklet'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="field field--full">
              <span className="field__label">Categories (comma separated slugs)</span>
              <input className="input" value={form.categorySlugs} onChange={set('categorySlugs')} />
            </label>
            <label className="field field--full">
              <span className="field__label">Image paths (comma separated)</span>
              <input className="input" value={form.images} onChange={set('images')} />
            </label>
            <label className="field field--full">
              <span className="field__label">Sizes (comma separated)</span>
              <input className="input" value={form.sizes} onChange={set('sizes')} />
            </label>
            <label className="field field--full">
              <span className="field__label">Description</span>
              <textarea className="textarea" value={form.description} onChange={set('description')} />
            </label>
            <label className="field field--full">
              <span className="field__label">Details & materials</span>
              <textarea className="textarea" style={{ minHeight: 80 }} value={form.details} onChange={set('details')} />
            </label>
            <label className="filter-opt field--full" style={{ marginBottom: 18 }}>
              <input type="checkbox" checked={Boolean(form.featured)} onChange={set('featured')} />
              Featured on the homepage
            </label>
          </div>
          <button type="submit" className="btn btn--gold">Save product</button>
        </form>
      )}

      <table className="table">
        <thead><tr><th>Piece</th><th>Price</th><th>Stock</th><th>Categories</th><th /></tr></thead>
        <tbody>
          {(data || []).map((p) => (
            <tr key={p.id}>
              <td>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <img src={p.images?.[0]} alt="" style={{ width: 38, height: 38, objectFit: 'cover' }} />
                  {p.name}
                </div>
              </td>
              <td>{money(p.price)}</td>
              <td>{p.stock}</td>
              <td className="small muted">{(p.categorySlugs || []).join(', ')}</td>
              <td>
                <div className="table__actions">
                  <button type="button" onClick={() => startEdit(p)}>Edit</button>
                  <button type="button" onClick={() => remove(p.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Orders() {
  const { data, reload } = useFetch('/admin/orders');

  const setStatus = async (id, status) => {
    await api.patch(`/admin/orders/${id}`, { status }).catch(() => {});
    reload();
  };

  return (
    <>
      <div className="admin__head"><h2 className="h3">Orders</h2></div>
      <table className="table">
        <thead><tr><th>Order</th><th>Client</th><th>Items</th><th>Total</th><th>Placed</th><th>Status</th></tr></thead>
        <tbody>
          {(data || []).map((o) => (
            <tr key={o.id}>
              <td>{o.number}</td>
              <td>
                {o.firstName} {o.lastName}
                <div className="small muted">{o.email}</div>
              </td>
              <td className="small muted">
                {o.items.map((i) => `${i.quantity} × ${i.name}`).join(', ')}
              </td>
              <td>{money(o.total)}</td>
              <td className="small muted">{dateShort(o.createdAt)}</td>
              <td>
                <select className="select--bare" value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} aria-label="Order status">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
          {(data || []).length === 0 && <tr><td colSpan={6} className="muted">No orders yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}

function Discounts() {
  const { data, reload } = useFetch('/admin/discounts');
  const [form, setForm] = useState({ code: '', type: 'percent', value: 10, minSubtotal: 0 });
  const [error, setError] = useState('');

  const create = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await api.post('/admin/discounts', form);
      setForm({ code: '', type: 'percent', value: 10, minSubtotal: 0 });
      reload();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggle = async (d) => {
    await api.patch(`/admin/discounts/${d.id}`, { active: !d.active }).catch(() => {});
    reload();
  };

  const remove = async (id) => {
    await api.del(`/admin/discounts/${id}`).catch(() => {});
    reload();
  };

  return (
    <>
      <div className="admin__head"><h2 className="h3">Discount codes</h2></div>
      <form className="account__card" style={{ marginBottom: 20 }} onSubmit={create}>
        {error && <div className="alert">{error}</div>}
        <div className="admin-form">
          <label className="field">
            <span className="field__label">Code</span>
            <input className="input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} />
          </label>
          <label className="field">
            <span className="field__label">Type</span>
            <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="percent">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </select>
          </label>
          <label className="field">
            <span className="field__label">Value</span>
            <input className="input" type="number" min="1" required value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} />
          </label>
          <label className="field">
            <span className="field__label">Minimum subtotal</span>
            <input className="input" type="number" min="0" value={form.minSubtotal} onChange={(e) => setForm({ ...form, minSubtotal: Number(e.target.value) })} />
          </label>
        </div>
        <button type="submit" className="btn btn--ink btn--sm">Create code</button>
      </form>

      <table className="table">
        <thead><tr><th>Code</th><th>Value</th><th>Minimum</th><th>Uses</th><th>Status</th><th /></tr></thead>
        <tbody>
          {(data || []).map((d) => (
            <tr key={d.id}>
              <td>{d.code}</td>
              <td>{d.type === 'percent' ? `${d.value}%` : money(d.value)}</td>
              <td>{money(d.minSubtotal)}</td>
              <td>{d.uses}</td>
              <td><span className={`status-pill ${d.active ? 'status-pill--delivered' : ''}`}>{d.active ? 'Active' : 'Paused'}</span></td>
              <td>
                <div className="table__actions">
                  <button type="button" onClick={() => toggle(d)}>{d.active ? 'Pause' : 'Activate'}</button>
                  <button type="button" onClick={() => remove(d.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Subscribers() {
  const { data } = useFetch('/admin/subscribers');
  return (
    <>
      <div className="admin__head"><h2 className="h3">Newsletter subscribers</h2><span className="small muted">{(data || []).length} total</span></div>
      <table className="table">
        <thead><tr><th>Email</th><th>Joined</th></tr></thead>
        <tbody>
          {(data || []).map((s) => (
            <tr key={s.id}><td>{s.email}</td><td className="small muted">{dateShort(s.createdAt)}</td></tr>
          ))}
          {(data || []).length === 0 && <tr><td colSpan={2} className="muted">No subscribers yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}

function Customers() {
  const { data } = useFetch('/admin/customers');
  return (
    <>
      <div className="admin__head"><h2 className="h3">Customers</h2></div>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Joined</th></tr></thead>
        <tbody>
          {(data || []).map((c) => (
            <tr key={c.id}><td>{c.name || '—'}</td><td>{c.email}</td><td className="small muted">{dateShort(c.createdAt)}</td></tr>
          ))}
          {(data || []).length === 0 && <tr><td colSpan={3} className="muted">No customers yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}

const PANELS = {
  overview: Overview, products: Products, orders: Orders, discounts: Discounts, subscribers: Subscribers, customers: Customers,
};

export default function Admin() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState('overview');

  if (loading) return <div className="spinner" />;

  if (!user || !user.isAdmin) {
    return (
      <div className="container" style={{ paddingBlock: 80 }}>
        <div className="empty-state">
          <h3 className="h3">{user ? 'Administrator access required' : 'Please sign in'}</h3>
          <p>
            {user
              ? 'This area is reserved for the Aurelia atelier team.'
              : 'Sign in with an administrator account to manage the store.'}
          </p>
          <Link to="/account" className="btn btn--ink">Go to account</Link>
        </div>
      </div>
    );
  }

  const Panel = PANELS[tab];

  return (
    <div className="container admin">
      <nav className="admin__nav" aria-label="Admin sections">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" className={tab === key ? 'is-on' : ''} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </nav>
      <div>
        <div className="admin__head">
          <div>
            <span className="eyebrow">Aurelia atelier</span>
            <h1 className="h2" style={{ fontSize: 30 }}>Store administration</h1>
          </div>
          <Link to="/" className="btn btn--outline btn--sm">View storefront</Link>
        </div>
        <Panel />
      </div>
    </div>
  );
}
