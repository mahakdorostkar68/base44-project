import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { featuredProperties } from '../data/properties';
import PropertyCard from './PropertyCard';
import Reveal from './Reveal';

export default function FeaturedProperties() {
  return (
    <section id="properties" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-medium leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
              Featured Properties
            </h2>
            <p className="mt-2 text-[13px] text-muted">
              Discover exceptional properties in Dubai&rsquo;s most sought-after locations.
            </p>
          </div>
          <Link to="/properties" className="link-arrow">
            View All Properties
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProperties.map((property, index) => (
            <Reveal key={property.id} delay={index * 80}>
              <PropertyCard property={property} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
