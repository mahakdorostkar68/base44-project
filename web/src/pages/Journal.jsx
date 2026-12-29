import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { journalArticles } from '../lib/content';
import { dateLong } from '../lib/format';

export default function Journal() {
  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">The Aurelia journal</span>
        <h1 className="h2">Notes on craft & style</h1>
        <p>Considered reading on jewelry, the atelier, and the art of giving something lasting.</p>
      </div>

      <div className="container" style={{ paddingBottom: 'clamp(56px, 8vw, 110px)' }}>
        <div className="journal-grid">
          {journalArticles.map((a, i) => (
            <Reveal as="article" className="journal-card" key={a.slug} delay={i}>
              <Link to={`/journal/${a.slug}`}>
                <img src={a.image} alt={a.title} loading="lazy" />
              </Link>
              <p className="journal-card__meta" style={{ marginTop: 16 }}>{a.category} · {dateLong(a.date)}</p>
              <h3><Link to={`/journal/${a.slug}`}>{a.title}</Link></h3>
              <p>{a.excerpt}</p>
              <Link to={`/journal/${a.slug}`} className="link-arrow" style={{ marginTop: 18, display: 'inline-flex' }}>
                Read the piece
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
