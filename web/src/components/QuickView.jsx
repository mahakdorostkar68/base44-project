import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { money } from '../lib/format';
import { useStore } from '../context/StoreContext';
import { IconClose, IconHeart } from './Icons';
import Stars from './Stars';

export default function QuickView() {
  const { quickView, setQuickView, addToCart, isWished, toggleWish } = useStore();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');

  useEffect(() => {
    if (!quickView) { setProduct(null); return undefined; }
    let cancelled = false;
    api.product(quickView)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setSize((data.sizes || [])[0] || '');
      })
      .catch(() => setProduct(null));
    return () => { cancelled = true; };
  }, [quickView]);

  useEffect(() => {
    if (!quickView) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setQuickView(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickView, setQuickView]);

  if (!quickView) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Quick view">
      <button type="button" className="modal__scrim" aria-label="Close quick view" onClick={() => setQuickView(null)} />
      <div className="modal__panel">
        <button type="button" className="icon-btn modal__close" onClick={() => setQuickView(null)} aria-label="Close">
          <IconClose />
        </button>
        {!product ? (
          <div className="skeleton" style={{ gridColumn: '1 / -1', minHeight: 380 }} />
        ) : (
          <>
            <div className="modal__img">
              <img src={product.images?.[0]} alt={product.name} />
            </div>
            <div className="modal__body">
              <span className="eyebrow">{product.jewelryType}</span>
              <h3 className="h3" style={{ margin: '8px 0 8px' }}>{product.name}</h3>
              <p className="pdp__price" style={{ fontSize: 20 }}>
                {money(product.price)}
                {product.compareAtPrice && <s>{money(product.compareAtPrice)}</s>}
              </p>
              <Stars value={product.rating} count={product.reviewCount} showCount />
              <p className="pdp__desc" style={{ fontSize: 14 }}>{product.description}</p>

              {product.sizes?.length > 0 && (
                <div className="pdp__opt">
                  <div className="pdp__opt-head"><span>Size</span></div>
                  <div className="size-row">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={`size-btn ${size === s ? 'is-on' : ''}`}
                        onClick={() => setSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pdp__actions" style={{ marginTop: 22 }}>
                <button
                  type="button"
                  className="btn btn--ink"
                  disabled={!product.inStock}
                  onClick={() => {
                    addToCart(product, { size });
                    setQuickView(null);
                  }}
                >
                  {product.inStock ? 'Add to bag' : 'Sold out'}
                </button>
                <button
                  type="button"
                  className={`btn btn--icon ${isWished(product.slug) ? 'is-on' : ''}`}
                  aria-label="Save to wishlist"
                  onClick={() => toggleWish(product.slug, product.name)}
                >
                  <IconHeart style={{ width: 17, height: 17 }} />
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                className="link-arrow"
                style={{ marginTop: 24, display: 'inline-flex' }}
                onClick={() => setQuickView(null)}
              >
                View full details
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
