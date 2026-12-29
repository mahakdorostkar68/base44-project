import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { money } from '../lib/format';
import { useStore } from '../context/StoreContext';
import Reveal from '../components/Reveal';
import Stars from '../components/Stars';
import ProductCard from '../components/ProductCard';
import {
  IconArrowRight, IconCheck, IconClock, IconGift, IconHeart, IconLock, IconMinus, IconPlus, IconReturn, IconTruck,
} from '../components/Icons';
import NotFound from './NotFound';

const RECENT_KEY = 'aurelia.recent';

function deliveryWindow() {
  const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const start = new Date();
  start.setDate(start.getDate() + 4);
  const end = new Date();
  end.setDate(end.getDate() + 6);
  return `${fmt(start)} – ${fmt(end)}`;
}

function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className={`acc__item ${open === i ? 'is-open' : ''}`} key={item.title}>
          <button type="button" className="acc__btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {item.title}
            <IconPlus />
          </button>
          <div className="acc__body">
            <p>{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [missing, setMissing] = useState(false);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [recent, setRecent] = useState([]);
  const { addToCart, isWished, toggleWish } = useStore();

  useEffect(() => {
    let cancelled = false;
    setProduct(null);
    setMissing(false);
    setQuantity(1);
    setActiveImage(0);
    api.product(slug)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setSize((data.sizes || [])[0] || '');
        setColor((data.colors || [])[0]?.name || '');
      })
      .catch(() => { if (!cancelled) setMissing(true); });
    return () => { cancelled = true; };
  }, [slug]);

  // recently viewed
  useEffect(() => {
    if (!slug) return;
    let stored = [];
    try { stored = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]'); } catch { stored = []; }
    const previous = stored.filter((s) => s !== slug).slice(0, 4);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify([slug, ...previous].slice(0, 5)));
    if (!previous.length) { setRecent([]); return; }
    Promise.all(previous.map((s) => api.product(s).catch(() => null)))
      .then((rows) => setRecent(rows.filter(Boolean)));
  }, [slug]);

  const wished = product ? isWished(product.slug) : false;
  const specs = useMemo(() => (product ? [
    { title: 'Details & materials', body: product.details || product.material },
    { title: 'Shipping & returns', body: 'Complimentary standard shipping over $150 and express delivery in 1–2 working days. Returns are accepted within 30 days on unworn pieces.' },
    { title: 'Care', body: 'Store separately in the pouch provided. Remove before swimming or applying perfume, and wipe pearls with a soft dry cloth.' },
  ] : []), [product]);

  if (missing) return <NotFound />;
  if (!product) return <div className="spinner" />;

  return (
    <>
      <div className="container" style={{ paddingTop: 26 }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          {product.categorySlugs?.[0] && (
            <>
              <span>/</span>
              <Link to={`/collections/${product.categorySlugs[0]}`}>{product.categorySlugs[0].replace(/-/g, ' ')}</Link>
            </>
          )}
          <span>/</span>
          <span style={{ color: 'var(--ink)' }}>{product.name}</span>
        </nav>
      </div>

      <div className="container pdp" style={{ paddingBlock: 'clamp(24px, 3vw, 40px) clamp(48px, 6vw, 80px)' }}>
        <div className="pdp__gallery">
          <div
            className={`pdp__frame ${zoomed ? 'is-zoomed' : ''}`}
            onClick={() => setZoomed((v) => !v)}
            role="button"
            tabIndex={0}
            aria-label="Toggle image zoom"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoomed((v) => !v); } }}
            data-cursor="view"
          >
            <img src={product.images[activeImage]} alt={product.name} />
            <span className="pdp__zoomhint">{zoomed ? 'Click to reduce' : 'Click to zoom'}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(product.images.length, 4)}, 1fr)`, gap: 10 }}>
            {product.images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => { setActiveImage(i); setZoomed(false); }}
                style={{
                  padding: 0, border: `1px solid ${i === activeImage ? 'var(--gold)' : 'transparent'}`,
                  background: 'var(--white)', aspectRatio: '1', overflow: 'hidden',
                }}
                aria-label={`View image ${i + 1}`}
              >
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp__info">
          {product.badge && <span className="eyebrow eyebrow--gold">{product.badge}</span>}
          <h1 className="pdp__title">{product.name}</h1>
          <div className="pdp__rating">
            <Stars value={product.rating} count={product.reviewCount} showCount />
            <span className="tiny muted" style={{ marginLeft: 6 }}>{product.reviewCount} reviews</span>
          </div>
          <p className="pdp__price" style={{ marginTop: 14 }}>
            {money(product.price)}
            {product.compareAtPrice && <s>{money(product.compareAtPrice)}</s>}
          </p>
          <p className="pdp__desc">{product.description}</p>
          <p className="small muted" style={{ marginTop: 10 }}>{product.material}</p>

          {product.sizes?.length > 0 && (
            <div className="pdp__opt">
              <div className="pdp__opt-head">
                <span>Size</span>
                <Link to="/pages/size-guide">Size guide</Link>
              </div>
              <div className="size-row">
                {product.sizes.map((s) => (
                  <button key={s} type="button" className={`size-btn ${size === s ? 'is-on' : ''}`} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors?.length > 0 && (
            <div className="pdp__opt">
              <div className="pdp__opt-head">
                <span>Finish</span>
                <span style={{ fontSize: 11.5, color: 'var(--ink-soft)' }}>{color}</span>
              </div>
              <div className="swatch-row">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`swatch ${color === c.name ? 'is-on' : ''}`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setColor(c.name)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="pdp__opt">
            <div className="pdp__opt-head"><span>Quantity</span></div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div className="qty qty--lg">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <IconMinus style={{ width: 13, height: 13 }} />
                </button>
                <span>{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(Math.min(10, quantity + 1))}>
                  <IconPlus style={{ width: 13, height: 13 }} />
                </button>
              </div>
              <span className={`small ${product.inStock ? 'muted' : ''}`}>
                {product.inStock ? `${product.stock} in stock` : 'Currently unavailable'}
              </span>
            </div>
          </div>

          <div className="pdp__actions">
            <button
              type="button"
              className="btn btn--ink"
              disabled={!product.inStock}
              onClick={() => addToCart(product, { quantity, size, color })}
            >
              {product.inStock ? 'Add to bag' : 'Sold out'}
            </button>
            <button
              type="button"
              className={`btn btn--icon ${wished ? 'is-on' : ''}`}
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => toggleWish(product.slug, product.name)}
            >
              <IconHeart style={{ width: 18, height: 18 }} />
            </button>
          </div>

          <div className="pdp__assure">
            <div className="pdp__assure-row">
              <IconTruck />
              <span><strong>Free shipping over $150.</strong> Order today for delivery {deliveryWindow()}.</span>
            </div>
            <div className="pdp__assure-row">
              <IconReturn />
              <span>30-day returns, complimentary within the EU, UK and US.</span>
            </div>
            <div className="pdp__assure-row">
              <IconGift />
              <span>Arrives in our signature ivory box, tied by hand.</span>
            </div>
            <div className="pdp__assure-row">
              <IconLock />
              <span>Secure checkout · Complimentary engraving on select pieces.</span>
            </div>
          </div>

          <Accordion items={specs} />
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <section className="section section--tight section--cream">
          <div className="container pdp__reviews" style={{ marginTop: 0 }}>
            <div className="section-head">
              <div className="section-head__copy">
                <span className="eyebrow">Client reviews</span>
                <h2 className="h2">{Number(product.rating).toFixed(1)} out of 5</h2>
                <p className="small muted">Based on {product.reviewCount} verified reviews.</p>
              </div>
            </div>
            {product.reviews.map((r, i) => (
              <div className="review" key={`${r.author}-${i}`}>
                <div>
                  <p className="review__who">{r.author}</p>
                  <p className="review__date">
                    {new Date(r.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                  <span className="testi__verified" style={{ marginTop: 6 }}>
                    <IconCheck style={{ width: 11, height: 11 }} /> Verified
                  </span>
                </div>
                <div>
                  <Stars value={r.rating} />
                  <p className="review__body" style={{ marginTop: 6 }}>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {product.related?.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__copy">
                <span className="eyebrow">You may also love</span>
                <h2 className="h2">Related pieces</h2>
              </div>
              <Link to="/shop" className="link-arrow">All pieces <IconArrowRight /></Link>
            </div>
            <div className="pgrid">
              {product.related.map((p, i) => (
                <Reveal key={p.slug} delay={i}><ProductCard product={p} showRating={false} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <div className="section-head__copy">
                <span className="eyebrow"><IconClock style={{ width: 12, height: 12, verticalAlign: '-1px' }} /> Recently viewed</span>
                <h2 className="h2" style={{ fontSize: 'clamp(24px, 2.6vw, 32px)' }}>Where you left off</h2>
              </div>
            </div>
            <div className="pgrid">
              {recent.map((p) => <ProductCard key={p.slug} product={p} showRating={false} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
