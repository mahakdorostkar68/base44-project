import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, RotateCcw, SearchX, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Select from '../components/ui/Select';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';
import { LOCATIONS, PRICE_BANDS, PROPERTY_TYPES, properties, type PriceBandValue } from '../data/properties';
import {
  countActiveFilters,
  filterProperties,
  filtersToParams,
  parseFilters,
  type Filters,
} from '../lib/filters';

const bedroomOptions = [
  { value: '', label: 'Any' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4+' },
];

const bathroomOptions = [
  { value: '', label: 'Any' },
  { value: '1', label: '1+' },
  { value: '2', label: '2+' },
  { value: '3', label: '3+' },
];

const sizeOptions = [
  { value: '', label: 'Any size' },
  { value: '1000', label: '1,000+ sq ft' },
  { value: '2000', label: '2,000+ sq ft' },
  { value: '3000', label: '3,000+ sq ft' },
  { value: '5000', label: '5,000+ sq ft' },
];

const statusOptions: { value: Filters['status']; label: string }[] = [
  { value: 'any', label: 'All' },
  { value: 'For Sale', label: 'For Sale' },
  { value: 'For Rent', label: 'For Rent' },
];

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const results = useMemo(() => filterProperties(properties, filters), [filters]);
  const activeCount = countActiveFilters(filters);

  const update = (patch: Partial<Filters>) => {
    setSearchParams(filtersToParams({ ...filters, ...patch }), { replace: true });
  };

  const reset = () => setSearchParams(new URLSearchParams(), { replace: true });

  return (
    <>
      <section className="border-b border-line/70 bg-ivory pb-10 pt-28 sm:pt-32">
        <div className="shell">
          <nav className="flex items-center gap-2 text-[11px] text-muted" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-navy">
              Home
            </Link>
            <span className="text-line">/</span>
            <span className="text-navy">Properties</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-[30px] font-medium leading-tight tracking-[-0.03em] text-navy sm:text-[38px]">
                The Portfolio
              </h1>
              <p className="mt-2 max-w-[520px] text-[13px] leading-relaxed text-muted">
                Handpicked residences, villas and commercial suites across Dubai — each one walked,
                measured and priced by our advisory team.
              </p>
            </div>
            <p className="text-[12px] text-muted">
              <span className="font-medium text-navy">{results.length}</span> of {properties.length}{' '}
              properties
            </p>
          </div>

          <SearchBar
            key={`${filters.location}-${filters.type}-${filters.price}`}
            className="mt-7 max-w-[860px]"
            initial={{ location: filters.location, type: filters.type, price: filters.price }}
            onSearch={(values) => update({ ...values, price: values.price as PriceBandValue })}
          />
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12">
        <div className="shell grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10">
          <div>
            <button
              type="button"
              onClick={() => setShowFilters((open) => !open)}
              className="flex w-full items-center justify-between rounded-md border border-line px-4 py-3 text-[12.5px] font-medium text-navy lg:hidden"
              aria-expanded={showFilters}
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
                Filters {activeCount ? `(${activeCount})` : ''}
              </span>
              <span className="text-[11px] text-muted">{showFilters ? 'Hide' : 'Show'}</span>
            </button>

            <div
              className={`mt-3 space-y-5 rounded-card border border-line bg-white p-4 lg:sticky lg:top-24 lg:mt-0 lg:block ${
                showFilters ? 'block' : 'hidden'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  Refine
                </p>
                {activeCount ? (
                  <button
                    type="button"
                    onClick={reset}
                    className="flex items-center gap-1 text-[11px] font-medium text-navy transition-colors hover:text-gold"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.8} />
                    Clear
                  </button>
                ) : null}
              </div>

              <div>
                <p className="field-label">Status</p>
                <div className="flex rounded-md border border-line p-0.5">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => update({ status: option.value })}
                      className={`flex-1 rounded-[5px] px-2 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                        filters.status === option.value
                          ? 'bg-navy text-white'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="field-label">Location</p>
                <Select
                  value={filters.location}
                  placeholder="All Dubai"
                  options={[
                    { value: '', label: 'All Dubai' },
                    ...LOCATIONS.filter((item) => item !== 'Dubai, UAE').map((item) => ({
                      value: item,
                      label: item,
                    })),
                  ]}
                  onChange={(value) => update({ location: value })}
                  compact
                  className="rounded-[10px] border border-line"
                />
              </div>

              <div>
                <p className="field-label">Property type</p>
                <Select
                  value={filters.type}
                  placeholder="Any type"
                  options={[
                    { value: '', label: 'Any type' },
                    ...PROPERTY_TYPES.map((item) => ({ value: item, label: item })),
                  ]}
                  onChange={(value) => update({ type: value })}
                  compact
                  className="border border-line"
                />
              </div>

              <div>
                <p className="field-label">Price</p>
                <Select
                  value={filters.price}
                  placeholder="Any price"
                  options={PRICE_BANDS.map((band) => ({ value: band.value, label: band.label }))}
                  onChange={(value) => update({ price: value as PriceBandValue })}
                  compact
                  className="border border-line"
                />
              </div>

              <div>
                <p className="field-label">Bedrooms</p>
                <div className="flex gap-1">
                  {bedroomOptions.map((option) => (
                    <button
                      key={option.value || 'any'}
                      type="button"
                      onClick={() => update({ bedrooms: option.value })}
                      className={`flex-1 rounded-md border py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                        filters.bedrooms === option.value
                          ? 'border-navy bg-navy text-white'
                          : 'border-line text-muted hover:border-navy/25 hover:text-navy'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="field-label">Bathrooms</p>
                <div className="flex gap-1">
                  {bathroomOptions.map((option) => (
                    <button
                      key={option.value || 'any'}
                      type="button"
                      onClick={() => update({ bathrooms: option.value })}
                      className={`flex-1 rounded-md border py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                        filters.bathrooms === option.value
                          ? 'border-navy bg-navy text-white'
                          : 'border-line text-muted hover:border-navy/25 hover:text-navy'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="field-label">Property size</p>
                <Select
                  value={filters.minSize}
                  placeholder="Any size"
                  options={sizeOptions}
                  onChange={(value) => update({ minSize: value })}
                  compact
                  className="border border-line"
                />
              </div>
            </div>
          </div>

          <div>
            {results.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((property, index) => (
                  <Reveal key={property.id} delay={Math.min(index, 5) * 60}>
                    <PropertyCard property={property} className="h-full" />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[380px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-ivory/60 px-6 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-muted shadow-sm">
                  <SearchX className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h2 className="mt-4 text-[17px] font-medium text-navy">No properties match this search</h2>
                <p className="mt-2 max-w-[320px] text-[12.5px] leading-relaxed text-muted">
                  Try widening the price range or removing a filter — our advisory team can also
                  source off-market options.
                </p>
                <button type="button" onClick={reset} className="btn-navy mt-5">
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Reset filters
                </button>
              </div>
            )}

            <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
              <Link to="/" className="link-arrow">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                Back to home
              </Link>
              <p className="text-[11.5px] text-muted">
                Prices in AED · updated weekly
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
