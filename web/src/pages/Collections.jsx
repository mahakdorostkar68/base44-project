import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import Reveal from '../components/Reveal';
import { IconArrowRight } from '../components/Icons';

export default function Collections() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.categories().then(setCategories).catch(() => {});
  }, []);

  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">Curated edits</span>
        <h1 className="h2">Collections</h1>
        <p>Seven ways to begin. Each collection is small, considered, and made to be kept.</p>
      </div>

      <div className="container" style={{ paddingBottom: 'clamp(56px, 8vw, 110px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'clamp(16px, 2vw, 28px)' }}>
          {categories.map((c, i) => (
            <Reveal as={Link} to={`/collections/${c.slug}`} className="promo__panel" key={c.slug} delay={i % 2}
              style={{ minHeight: 380 }}>
              <img src={c.image} alt={c.name} loading="lazy" />
              <div className="promo__copy">
                <span className="eyebrow">{c.tagline}</span>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <span className="link-arrow" style={{ color: 'var(--ivory)', alignSelf: 'flex-start' }}>
                  Explore <IconArrowRight />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
