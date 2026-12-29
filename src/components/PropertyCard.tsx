import { Link } from 'react-router-dom';
import { ArrowRight, Bath, BedDouble, Heart, MapPin, Maximize } from 'lucide-react';
import type { Property } from '../data/properties';
import { areaLabel, bathroomLabel, bedroomLabel, propertyPrice, priceSuffix } from '../lib/format';
import { useWishlist } from '../lib/wishlist';

type PropertyCardProps = {
  property: Property;
  className?: string;
};

export default function PropertyCard({ property, className = '' }: PropertyCardProps) {
  const { has, toggle } = useWishlist();
  const saved = has(property.id);

  return (
    <article
      className={`group relative overflow-hidden rounded-card border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-navy/15 hover:shadow-lift ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
        <img
          src={property.image}
          alt={`${property.title} in ${property.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]"
        />
        <span
          className={`absolute left-3 top-3 rounded-[5px] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] backdrop-blur ${
            property.status === 'For Rent'
              ? 'bg-navy-deep/85 text-white'
              : 'bg-white/92 text-navy'
          }`}
        >
          {property.status}
        </span>
        <button
          type="button"
          onClick={() => toggle(property.id)}
          aria-label={saved ? `Remove ${property.title} from wishlist` : `Save ${property.title} to wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/92 text-navy backdrop-blur transition-all duration-300 hover:bg-white"
        >
          <Heart
            className={`h-[15px] w-[15px] transition-colors duration-300 ${saved ? 'fill-gold text-gold' : 'text-navy'}`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      <div className="p-4 sm:p-[18px]">
        <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase text-muted" style={{ letterSpacing: '0.1em' }}>
          <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.7} />
          {property.location}
        </p>

        <h3 className="mt-2 text-[15px] font-medium leading-snug text-navy">
          <Link to={`/properties/${property.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {property.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex items-baseline gap-1.5 text-[14px] font-semibold tracking-[-0.01em] text-navy-deep">
          {propertyPrice(property)}
          {priceSuffix(property) ? (
            <span className="text-[11px] font-normal text-muted">{priceSuffix(property)}</span>
          ) : null}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line/80 pt-3 text-[11.5px] text-muted">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5" strokeWidth={1.5} />
            {bedroomLabel(property.bedrooms)}
          </span>
          <span className="h-3 w-px bg-line" />
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5" strokeWidth={1.5} />
            {bathroomLabel(property.bathrooms)}
          </span>
          <span className="h-3 w-px bg-line" />
          <span className="flex items-center gap-1.5">
            <Maximize className="h-3.5 w-3.5" strokeWidth={1.5} />
            {areaLabel(property.areaSqft)}
          </span>
        </div>

        <span className="mt-3.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-navy transition-colors duration-300 group-hover:text-gold">
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.6} />
        </span>
      </div>
    </article>
  );
}
