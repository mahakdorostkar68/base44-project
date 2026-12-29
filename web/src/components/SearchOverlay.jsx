import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useStore } from '../context/StoreContext';
import { IconClose, IconSearch } from './Icons';
import ProductCard from './ProductCard';

const SUGGESTIONS = ['Rings', 'Diamond', 'Pearl', 'Gold bracelet', 'Wedding'];

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useStore();
  const [term, setTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchOpen) return undefined;
    setTerm('');
    setResults([]);
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => { if (e.key === 'Escape') closeSearch(); };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, closeSearch]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    if (term.trim().length < 2) { setResults([]); return undefined; }
    let cancelled = false;
    setLoading(true);
    const t = setTimeout(() => {
      api.products({ q: term.trim() })
        .then((rows) => { if (!cancelled) setResults(rows.slice(0, 4)); })
        .catch(() => { if (!cancelled) setResults([]); })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 260);
    return () => { cancelled = true; clearTimeout(t); };
  }, [term, searchOpen]);

  if (!searchOpen) return null;

  const submit = (event) => {
    event.preventDefault();
    if (!term.trim()) return;
    navigate(`/search?q=${encodeURIComponent(term.trim())}`);
    closeSearch();
  };

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="container search-overlay__inner">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
          <span className="eyebrow">Search Aurelia</span>
          <button type="button" className="icon-btn" onClick={closeSearch} aria-label="Close search">
            <IconClose />
          </button>
        </div>

        <form className="search-overlay__bar" onSubmit={submit}>
          <IconSearch style={{ width: 22, height: 22, color: 'var(--taupe)' }} />
          <input
            ref={inputRef}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search rings, pearls, gifts…"
            aria-label="Search products"
          />
          <button type="submit" className="btn btn--ink btn--sm">Search</button>
        </form>

        <div className="search-hint">
          <span className="tiny muted" style={{ alignSelf: 'center', marginRight: 6 }}>Popular</span>
          {SUGGESTIONS.map((s) => (
            <button type="button" key={s} className="chip" onClick={() => setTerm(s)}>{s}</button>
          ))}
        </div>

        {loading && <div className="spinner" />}

        {!loading && results.length > 0 && (
          <>
            <div className="search-results">
              {results.map((p) => <ProductCard key={p.slug} product={p} showRating={false} />)}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center' }}>
              <Link to={`/search?q=${encodeURIComponent(term.trim())}`} className="link-arrow" onClick={closeSearch}>
                View all results
              </Link>
            </div>
          </>
        )}

        {!loading && term.trim().length >= 2 && results.length === 0 && (
          <p className="muted" style={{ marginTop: 34 }}>No pieces match “{term}”. Try a broader term.</p>
        )}
      </div>
    </div>
  );
}
