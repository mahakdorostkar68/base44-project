import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { money } from '../lib/format';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
import { IconClose, IconSliders } from './Icons';

const SORT_OPTIONS = [
  ['featured', 'Featured'],
  ['newest', 'Newest'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
  ['best', 'Bestselling'],
];

const RATINGS = [
  ['4', '4 stars & up'],
  ['4.5', '4.5 stars & up'],
];

export default function ProductBrowser({ category, heading, eyebrow, intro, banner }) {
  const [params, setParams] = useSearchParams();
  const [meta, setMeta] = useState({ materials: [], types: [], priceMax: 3000 });
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const sort = params.get('sort') || 'featured';
  const q = params.get('q') || '';
  const activeCategory = category || params.get('category') || '';
  const [material, setMaterial] = useState('');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [rating, setRating] = useState('');
  const [inStock, setInStock] = useState(false);

  useEffect(() => {
    api.productMeta().then(setMeta).catch(() => {});
    if (!category) api.categories().then(setCategories).catch(() => {});
  }, [category]);

  useEffect(() => {
    if (params.get('maxPrice') && !maxPrice) setMaxPrice(params.get('maxPrice'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    setProducts(null);
    api.products({
      category: activeCategory || undefined,
      material: material || undefined,
      type: type || undefined,
      maxPrice: maxPrice || undefined,
      rating: rating || undefined,
      inStock: inStock ? 'true' : undefined,
      q: q || undefined,
      sort,
    })
      .then((rows) => { if (!cancelled) setProducts(rows); })
      .catch(() => { if (!cancelled) setProducts([]); });
    return () => { cancelled = true; };
  }, [activeCategory, material, type, maxPrice, rating, inStock, q, sort]);

  const activeCount = useMemo(
    () => [material, type, maxPrice, rating, inStock ? 'y' : '', !category && activeCategory ? 'c' : ''].filter(Boolean).length,
    [material, type, maxPrice, rating, inStock, activeCategory, category]
  );

  const clearAll = () => {
    setMaterial(''); setType(''); setMaxPrice(''); setRating(''); setInStock(false);
    if (!category) {
      const next = new URLSearchParams(params);
      next.delete('category');
      next.delete('maxPrice');
      setParams(next);
    }
  };

  const setSort = (value) => {
    const next = new URLSearchParams(params);
    next.set('sort', value);
    setParams(next, { replace: true });
  };

  return (
    <>
      {banner ? (
        <section className="collection-hero" style={{ position: 'relative', minHeight: 320, display: 'grid', placeItems: 'center', textAlign: 'center', color: 'var(--ivory)', overflow: 'hidden' }}>
          <img src={banner} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(32,30,27,0.34)' }} />
          <div className="container" style={{ position: 'relative', padding: 'clamp(40px,7vw,80px) 0' }}>
            {eyebrow && <span className="eyebrow" style={{ color: 'rgba(248,245,239,.82)' }}>{eyebrow}</span>}
            <h1 className="h2" style={{ color: 'var(--ivory)', margin: '14px 0 12px' }}>{heading}</h1>
            {intro && <p style={{ color: 'rgba(248,245,239,.86)', maxWidth: 520, margin: '0 auto', fontSize: 15 }}>{intro}</p>}
          </div>
        </section>
      ) : (
        <div className="container page-head">
          <span className="eyebrow">{eyebrow || 'The collection'}</span>
          <h1 className="h2">{heading}</h1>
          {intro && <p>{intro}</p>}
        </div>
      )}

      <div className="container shop-layout" style={{ paddingBottom: 'clamp(56px, 8vw, 110px)' }}>
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Filters">
          <div className="filter-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0 }}>Filter</h4>
            {activeCount > 0 && (
              <button type="button" className="tiny" style={{ textDecoration: 'underline', color: 'var(--taupe)' }} onClick={clearAll}>
                Clear all
              </button>
            )}
          </div>

          {!category && categories.length > 0 && (
            <div className="filter-group">
              <h4>Category</h4>
              <div className="filter-list">
                <Link to="/shop" className={`filter-opt ${!activeCategory ? 'is-on' : ''}`} style={{ fontWeight: !activeCategory ? 500 : 400 }}>
                  All pieces
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/shop?category=${c.slug}`}
                    className="filter-opt"
                    style={{ fontWeight: activeCategory === c.slug ? 500 : 400 }}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="filter-group">
            <h4>Price</h4>
            <input
              type="range"
              className="price-slider"
              min="0"
              max={meta.priceMax || 3000}
              step="50"
              value={maxPrice || meta.priceMax || 3000}
              onChange={(e) => setMaxPrice(e.target.value === String(meta.priceMax) ? '' : e.target.value)}
              aria-label="Maximum price"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span className="small muted">$0</span>
              <span className="small muted">Up to {money(maxPrice || meta.priceMax || 3000)}</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Material</h4>
            <div className="filter-list">
              {meta.materials.map((m) => (
                <label className="filter-opt" key={m}>
                  <input type="checkbox" checked={material === m} onChange={() => setMaterial(material === m ? '' : m)} />
                  {m}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Jewelry type</h4>
            <div className="filter-list">
              {meta.types.map((t) => (
                <label className="filter-opt" key={t}>
                  <input type="checkbox" checked={type === t} onChange={() => setType(type === t ? '' : t)} />
                  {t}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Availability</h4>
            <label className="filter-opt">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              In stock only
            </label>
          </div>

          <div className="filter-group">
            <h4>Rating</h4>
            <div className="filter-list">
              {RATINGS.map(([value, label]) => (
                <label className="filter-opt" key={value}>
                  <input type="checkbox" checked={rating === value} onChange={() => setRating(rating === value ? '' : value)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="toolbar">
            <span className="toolbar__count">
              {products === null ? 'Loading…' : `${products.length} ${products.length === 1 ? 'piece' : 'pieces'}`}
              {q ? ` for “${q}”` : ''}
            </span>
            <div className="toolbar__right">
              <button type="button" className="btn btn--outline btn--sm filter-toggle" onClick={() => setFiltersOpen((v) => !v)}>
                <IconSliders style={{ width: 14, height: 14 }} />
                {filtersOpen ? 'Hide filters' : 'Filters'}
                {activeCount > 0 ? ` (${activeCount})` : ''}
              </button>
              <label className="sr-only" htmlFor="sort">Sort by</label>
              <select id="sort" className="select--bare" value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORT_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
          </div>

          {products === null ? (
            <div className="pgrid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '1 / 1.3' }} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <h3 className="h3">Nothing matches quite yet</h3>
              <p>Try widening your filters, or explore the full collection.</p>
              <button type="button" className="btn btn--ink" onClick={clearAll}>Clear filters</button>
            </div>
          ) : (
            <div className="pgrid">
              {products.map((p, i) => (
                <Reveal key={p.slug} delay={i % 4}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export function FilterPill({ children, onRemove }) {
  return (
    <span className="chip is-active">
      {children}
      <button type="button" onClick={onRemove} aria-label="Remove filter"><IconClose style={{ width: 11, height: 11 }} /></button>
    </span>
  );
}
