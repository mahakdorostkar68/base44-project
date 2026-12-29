import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { cartKey, money } from '../lib/format';
import { IconMinus, IconPlus, IconReturn, IconTruck } from '../components/Icons';

export default function Cart() {
  const { cart, updateQuantity, removeItem, cartSubtotal } = useStore();
  const shipping = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 12;

  return (
    <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 110px)' }}>
      <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
        <span className="eyebrow">Your selection</span>
        <h1 className="h2">Shopping Bag</h1>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h3 className="h3">Your bag is empty</h3>
          <p>Every piece is made to be kept. Begin with something you will still love in twenty years.</p>
          <Link to="/shop" className="btn btn--ink">Explore the collection</Link>
        </div>
      ) : (
        <div className="cart-layout" style={{ marginTop: 34 }}>
          <div>
            {cart.map((item) => {
              const key = cartKey(item);
              return (
                <div className="cart-line" key={key}>
                  <Link to={`/product/${item.slug}`} className="cart-line__img">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>
                  <div>
                    <Link to={`/product/${item.slug}`} className="cart-line__name">{item.name}</Link>
                    <p className="cart-line__meta">
                      {[item.size && `Size ${item.size}`, item.color].filter(Boolean).join(' · ')}
                    </p>
                    <div className="cart-line__ctrl">
                      <div className="qty">
                        <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(key, item.quantity - 1)}>
                          <IconMinus style={{ width: 11, height: 11 }} />
                        </button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(key, item.quantity + 1)}>
                          <IconPlus style={{ width: 11, height: 11 }} />
                        </button>
                      </div>
                      <button type="button" className="line-item__remove" onClick={() => removeItem(key)}>Remove</button>
                    </div>
                  </div>
                  <div className="cart-line__price">{money(item.price * item.quantity)}</div>
                </div>
              );
            })}

            <div style={{ marginTop: 28, display: 'grid', gap: 10 }}>
              <p className="pdp__assure-row"><IconTruck /><span>Complimentary shipping on orders over $150.</span></p>
              <p className="pdp__assure-row"><IconReturn /><span>30-day returns on unworn pieces.</span></p>
            </div>
          </div>

          <aside className="summary">
            <h3>Order summary</h3>
            <div className="summary__row"><span>Subtotal</span><span>{money(cartSubtotal)}</span></div>
            <div className="summary__row"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : money(shipping)}</span></div>
            <div className="summary__row summary__row--total"><span>Total</span><span>{money(cartSubtotal + shipping)}</span></div>
            <p className="summary__note">Discount codes and delivery options are applied at checkout.</p>
            <Link to="/checkout" className="btn btn--gold btn--block" style={{ marginTop: 20 }}>Proceed to checkout</Link>
            <Link to="/shop" className="btn btn--outline btn--block" style={{ marginTop: 10 }}>Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
