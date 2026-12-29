import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, RotateCcw, Search, Wallet } from 'lucide-react';
import Select from './ui/Select';
import { LOCATIONS, PRICE_BANDS, PROPERTY_TYPES, type PriceBandValue } from '../data/properties';
import { emptyFilters, filtersToParams } from '../lib/filters';

export type SearchValues = {
  location: string;
  type: string;
  price: PriceBandValue;
};

type SearchBarProps = {
  initial?: Partial<SearchValues>;
  onSearch?: (values: SearchValues) => void;
  className?: string;
};

export default function SearchBar({ initial, onSearch, className = '' }: SearchBarProps) {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initial?.location || 'Dubai, UAE');
  const [type, setType] = useState(initial?.type || '');
  const [price, setPrice] = useState<PriceBandValue>(initial?.price || 'any');

  const dirty = location !== 'Dubai, UAE' || type !== '' || price !== 'any';

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const values = { location, type, price };
    if (onSearch) {
      onSearch(values);
      return;
    }
    const params = filtersToParams({ ...emptyFilters, location, type, price });
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const reset = () => {
    setLocation('Dubai, UAE');
    setType('');
    setPrice('any');
  };

  return (
    <form
      onSubmit={submit}
      className={`rounded-[14px] border border-white/70 bg-white/95 p-2 shadow-float backdrop-blur-md ${className}`}
      role="search"
      aria-label="Property search"
    >
      <div className="grid grid-cols-1 divide-y divide-line/70 md:grid-cols-[1.25fr_1fr_1fr_auto] md:divide-x md:divide-y-0">
        <Select
          label="Location"
          icon={MapPin}
          value={location}
          placeholder="Dubai, UAE"
          options={LOCATIONS.map((item) => ({ value: item, label: item }))}
          onChange={setLocation}
        />
        <Select
          label="Property Type"
          icon={Building2}
          value={type}
          placeholder="Any Type"
          options={[
            { value: '', label: 'Any Type' },
            ...PROPERTY_TYPES.map((item) => ({ value: item, label: item })),
          ]}
          onChange={setType}
        />
        <Select
          label="Price Range"
          icon={Wallet}
          value={price}
          placeholder="Any Price"
          options={PRICE_BANDS.map((band) => ({ value: band.value, label: band.label }))}
          onChange={(value) => setPrice(value as PriceBandValue)}
        />
        <div className="flex items-center gap-1 p-1 md:pl-2">
          {dirty ? (
            <button
              type="button"
              onClick={reset}
              aria-label="Reset search"
              className="grid h-11 w-10 place-items-center rounded-[10px] text-muted transition-colors duration-200 hover:bg-ivory hover:text-navy"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
            </button>
          ) : null}
          <button
            type="submit"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-navy px-6 text-[13px] font-medium text-white transition-all duration-300 hover:bg-navy-deep hover:shadow-lift md:w-auto"
          >
            <Search className="h-4 w-4" strokeWidth={1.8} />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
