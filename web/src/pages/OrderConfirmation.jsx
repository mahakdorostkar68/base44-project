import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { money } from '../lib/format';
import { IconCheck } from '../components/Icons';

export default function OrderConfirmation() {
  const { number } = useParams();
  const [params] = useSearchParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.order(number, params.get('email') || '')
      .then(setOrder)
      .catch((err) => setError(err.message));
  }, [number, params]);

  if (error) {
    return (
      <div className="container" style={{ paddingBlock: 80 }}>
        <div className="empty-state">
          <h3 className="h3">We could not find that order</h3>
          <p>{error}</p>
          <Link to="/shop" className="btn btn--ink">Back to the collection</Link>
        </div>
      </div>
    );
  }

  if (!order) return <div className="spinner" />;

  return (
    <div className="container">
      <div className="confirm">
        <span className="confirm__mark"><IconCheck /></span>
        <span className="eyebrow">Thank you</span>
        <h1 className="h2" style={{ margin: '14px 0 10px' }}>Your order is confirmed</h1>
        <p className="lead" style={{ fontSize: 15 }}>
          A confirmation has been sent to {order.email}. Every piece is checked and wrapped by hand
          before it leaves the atelier.
        </p>
        <p className="confirm__num">Order {order.number}</p>

        <div className="confirm__card">
          {order.items.map((item, i) => (
            <div className="order-line" key={`${item.name}-${i}`}>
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
          <div className="summary__row" style={{ marginTop: 14 }}><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
          {order.discountAmount > 0 && (
            <div className="summary__row"><span>Discount ({order.discountCode})</span><span>−{money(order.discountAmount)}</span></div>
          )}
          <div className="summary__row"><span>Shipping</span><span>{order.shipping === 0 ? 'Complimentary' : money(order.shipping)}</span></div>
          <div className="summary__row summary__row--total"><span>Total</span><span>{money(order.total)}</span></div>
          <div style={{ marginTop: 20, borderTop: '1px solid var(--line-soft)', paddingTop: 16 }}>
            <p className="tiny muted">Shipping to</p>
            <p className="small" style={{ marginTop: 4 }}>
              {order.firstName} {order.lastName}<br />
              {order.address.address1}{order.address.address2 ? `, ${order.address.address2}` : ''}<br />
              {order.address.city} {order.address.postalCode}<br />
              {order.address.country}
            </p>
          </div>
        </div>

        <div style={{ marginTop: 30, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/shop" className="btn btn--ink">Continue shopping</Link>
          <Link to="/account" className="btn btn--outline">View my orders</Link>
        </div>
      </div>
    </div>
  );
}
