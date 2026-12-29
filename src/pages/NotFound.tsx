import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[78vh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow text-gold">404</p>
      <h1 className="mt-4 text-[30px] font-medium tracking-[-0.02em] text-navy">
        This page has moved on
      </h1>
      <p className="mt-3 max-w-[380px] text-[13px] leading-relaxed text-muted">
        The page you are looking for is not here. Explore the portfolio or return to the home page.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-navy">
          Back to home
        </Link>
        <Link to="/properties" className="btn-ghost">
          View properties
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}
