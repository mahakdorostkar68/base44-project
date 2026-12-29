import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';
import { properties } from '../data/properties';
import { useWishlist } from '../lib/wishlist';

export default function Wishlist() {
  const { ids, clear } = useWishlist();
  const saved = properties.filter((property) => ids.includes(property.id));

  return (
    <>
      <section className="border-b border-line/70 bg-ivory pb-9 pt-28 sm:pt-32">
        <div className="shell">
          <nav className="flex items-center gap-2 text-[11px] text-muted" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-navy">
              Home
            </Link>
            <span className="text-line">/</span>
            <span className="text-navy">Wishlist</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[30px] font-medium leading-tight tracking-[-0.03em] text-navy sm:text-[36px]">
                Your Wishlist
              </h1>
              <p className="mt-2 text-[13px] text-muted">
                {saved.length
                  ? `${saved.length} ${saved.length === 1 ? 'property' : 'properties'} saved for review.`
                  : 'Save the properties you love and compare them side by side.'}
              </p>
            </div>
            {saved.length ? (
              <button
                type="button"
                onClick={clear}
                className="text-[12px] font-medium text-muted transition-colors hover:text-navy"
              >
                Clear wishlist
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="shell">
          {saved.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {saved.map((property, index) => (
                <Reveal key={property.id} delay={index * 60}>
                  <PropertyCard property={property} className="h-full" />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-ivory/60 px-6 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-gold shadow-sm">
                <Heart className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="mt-4 text-[17px] font-medium text-navy">Nothing saved yet</h2>
              <p className="mt-2 max-w-[340px] text-[12.5px] leading-relaxed text-muted">
                Tap the heart on any property to keep it here. Your list is stored on this device.
              </p>
              <Link to="/properties" className="btn-navy mt-5">
                Browse properties
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
