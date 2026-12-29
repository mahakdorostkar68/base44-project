import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { IconArrowRight } from '../components/Icons';

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: 'clamp(64px, 12vw, 140px)', textAlign: 'center' }}>
      <Reveal>
        <span className="eyebrow">Page not found</span>
        <h1 className="display" style={{ margin: '18px 0 14px' }}>404</h1>
        <p className="lead" style={{ maxWidth: 420, margin: '0 auto 30px' }}>
          This page has slipped away. Let us take you back to something beautiful.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--ink">Return home</Link>
          <Link to="/shop" className="btn btn--outline">Shop the collection</Link>
        </div>
      </Reveal>
    </div>
  );
}
