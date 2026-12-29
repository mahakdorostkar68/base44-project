import { Link, useParams } from 'react-router-dom';
import { journalArticles } from '../lib/content';
import { dateLong } from '../lib/format';
import NotFound from './NotFound';

export default function Article() {
  const { slug } = useParams();
  const article = journalArticles.find((a) => a.slug === slug);

  if (!article) return <NotFound />;

  const more = journalArticles.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <>
      <div className="container" style={{ paddingTop: 30 }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/journal">Journal</Link><span>/</span>
          <span style={{ color: 'var(--ink)' }}>{article.category}</span>
        </nav>
      </div>

      <article className="container" style={{ paddingBlock: 'clamp(28px, 4vw, 48px) clamp(56px, 8vw, 100px)', maxWidth: 880 }}>
        <p className="journal-card__meta">{article.category} · {dateLong(article.date)}</p>
        <h1 className="h2" style={{ margin: '14px 0 26px' }}>{article.title}</h1>
        <img src={article.image} alt={article.title} style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover' }} />
        <div className="prose" style={{ marginTop: 34 }}>
          {article.body.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
        </div>
      </article>

      <section className="section section--tight section--cream">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Continue reading</span>
              <h2 className="h2">More from the journal</h2>
            </div>
            <Link to="/journal" className="link-arrow">All articles</Link>
          </div>
          <div className="journal-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {more.map((a) => (
              <article className="journal-card" key={a.slug}>
                <Link to={`/journal/${a.slug}`}><img src={a.image} alt={a.title} loading="lazy" /></Link>
                <p className="journal-card__meta" style={{ marginTop: 14 }}>{a.category}</p>
                <h3><Link to={`/journal/${a.slug}`}>{a.title}</Link></h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
