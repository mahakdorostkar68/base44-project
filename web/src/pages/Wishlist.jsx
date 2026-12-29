import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';

export default function Wishlist() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.products({})
      .then((rows) => {
        if (cancelled) return;
        setProducts(rows.filter((p) => wishlist.includes(p.slug)));
      })
      .catch(() => setProducts([]))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [wishlist]);

  return (
    <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 110px)' }}>
      <div className="page-head" style={{ paddingTop: 0, textAlign: 'left' }}>
        <span className="eyebrow">Saved pieces</span>
        <h1 className="h2">Your Wishlist</h1>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : products.length === 0 ? (
        <div className="empty-state">
          <h3 className="h3">Nothing saved yet</h3>
          <p>Tap the heart on any piece to keep it here for later.</p>
          <Link to="/shop" className="btn btn--ink">Explore the collection</Link>
        </div>
      ) : (
        <div className="pgrid" style={{ marginTop: 20 }}>
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i % 4}><ProductCard product={p} /></Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
