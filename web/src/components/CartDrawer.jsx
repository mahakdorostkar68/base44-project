import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { cartKey, money } from '../lib/format';
import { IconClose, IconMinus, IconPlus } from './Icons';

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, updateQuantity, removeItem, cartSubtotal } = useStore();
  const freeShippingGap = Math.max(0, 150 - cartSubtotal);

  return (
    <div className={`drawer ${cartOpen ? 'is-open' : ''}`} aria-hidden={!cartOpen}>
      <button type="button" className="drawer__scrim" aria-label="Close bag" onClick={closeCart} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <div className="drawer__head">
          <h3>Your bag ({cart.reduce((n, i) => n + i.quantity, 0)})</h3>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close bag">
            <IconClose />
          </button>
        </div>

        <div className="drawer__body">
          {cart.length === 0 ? (
            <div style={{ padding: '48px 0', textAlign: 'center' }}>
              <p className="h3" style={{ marginBottom: 10 }}>Your bag is empty</p>
              <p className="small muted" style={{ marginBottom: 22 }}>
                Every piece is made to be kept. Begin with something you will still love in twenty years.
              </p>
              <Link to="/shop" className="btn btn--outline" onClick={closeCart}>Explore the collection</Link>
            </div>
          ) : (
            cart.map((item) => {
              const key = cartKey(item);
              return (
                <div className="line-item" key={key}>
                  <div className="line-item__img">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>
                  <div>
                    <Link to={`/product/${item.slug}`} className="line-item__name" onClick={closeCart}>{item.name}</Link>
                    <p className="line-item__meta">
                      {[item.size && `Size ${item.size}`, item.color].filter(Boolean).join(' · ')}
                    </p>
                    <div className="line-item__row">
                      <div className="qty">
                        <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(key, item.quantity - 1)}>
                          <IconMinus style={{ width: 11, height: 11 }} />
                        </button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(key, item.quantity + 1)}>
                          <IconPlus style={{ width: 11, height: 11 }} />
                        </button>
                      </div>
                      <span className="line-item__price">{money(item.price * item.quantity)}</span>
                    </div>
                    <button type="button" className="line-item__remove" style={{ marginTop: 8 }} onClick={() => removeItem(key)}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer__foot">
            <div className="drawer__subtotal">
              <span>Subtotal</span>
              <span>{money(cartSubtotal)}</span>
            </div>
            <p className="drawer__note">
              {freeShippingGap > 0
                ? `Add ${money(freeShippingGap)} more for complimentary shipping.`
                : 'Complimentary shipping and gift wrapping included.'}
            </p>
            <div className="drawer__actions">
              <Link to="/checkout" className="btn btn--gold btn--block" onClick={closeCart}>Checkout</Link>
              <Link to="/cart" className="btn btn--outline btn--block" onClick={closeCart}>View bag</Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
