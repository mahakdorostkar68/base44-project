import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { money } from '../lib/format';
import { IconBag, IconHeart, IconZoom } from './Icons';
import Stars from './Stars';

export default function ProductCard({ product, showRating = true }) {
  const { addToCart, isWished, toggleWish, setQuickView } = useStore();
  const [primary, secondary] = product.images || [];
  const wished = isWished(product.slug);
  const lowStock = product.inStock && product.stock <= 6;

  return (
    <article className="pcard">
      <div className="pcard__media" data-cursor="view">
        <Link to={`/product/${product.slug}`} aria-label={product.name}>
          <img className="is-primary" src={primary} alt={product.name} loading="lazy" width="1000" height="1000" />
          {secondary && <img className="is-alt" src={secondary} alt="" aria-hidden="true" loading="lazy" width="1000" height="1000" />}
        </Link>

        {product.badge && (
          <span className={`pcard__badge ${product.badge.toLowerCase() === 'new' ? 'pcard__badge--new' : ''}`}>
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className={`pcard__wish ${wished ? 'is-on' : ''}`}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => toggleWish(product.slug, product.name)}
        >
          <IconHeart />
        </button>

        <div className="pcard__quick">
          <button
            type="button"
            className="btn btn--ink"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
          >
            {product.inStock ? 'Quick add' : 'Sold out'}
          </button>
          <button
            type="button"
            className="btn btn--ink btn--icon"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickView(product.slug)}
          >
            <IconZoom style={{ width: 15, height: 15 }} />
          </button>
        </div>
      </div>

      <div className="pcard__meta">
        <span className="pcard__cat">{product.jewelryType || 'Fine jewelry'}</span>
        <Link to={`/product/${product.slug}`} className="pcard__name">{product.name}</Link>
        <p className="pcard__price">
          {money(product.price)}
          {product.compareAtPrice && <s>{money(product.compareAtPrice)}</s>}
        </p>
        {showRating && <Stars value={product.rating} count={product.reviewCount} showCount />}
        <p className={`pcard__stock ${lowStock ? 'is-low' : ''}`}>
          {product.inStock ? (lowStock ? `Only ${product.stock} left` : 'In stock') : 'Currently unavailable'}
        </p>
      </div>
    </article>
  );
}

export function QuickAddIcon() {
  return <IconBag />;
}
