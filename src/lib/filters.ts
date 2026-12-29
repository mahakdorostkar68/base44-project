import {
  PRICE_BANDS,
  type PriceBandValue,
  type Property,
  type PropertyStatus,
} from '../data/properties';

export type Filters = {
  location: string;
  type: string;
  price: PriceBandValue;
  status: 'any' | PropertyStatus;
  bedrooms: string;
  bathrooms: string;
  minSize: string;
  q: string;
};

export const emptyFilters: Filters = {
  location: '',
  type: '',
  price: 'any',
  status: 'any',
  bedrooms: '',
  bathrooms: '',
  minSize: '',
  q: '',
};

const isPriceBand = (value: string): value is PriceBandValue =>
  PRICE_BANDS.some((band) => band.value === value);

export const parseFilters = (params: URLSearchParams): Filters => {
  const price = params.get('price') ?? 'any';
  const status = params.get('status') ?? 'any';

  return {
    location: params.get('location') ?? '',
    type: params.get('type') ?? '',
    price: isPriceBand(price) ? price : 'any',
    status: status === 'For Sale' || status === 'For Rent' ? status : 'any',
    bedrooms: params.get('beds') ?? '',
    bathrooms: params.get('baths') ?? '',
    minSize: params.get('size') ?? '',
    q: params.get('q') ?? '',
  };
};

export const filtersToParams = (filters: Filters): URLSearchParams => {
  const params = new URLSearchParams();
  if (filters.location) params.set('location', filters.location);
  if (filters.type) params.set('type', filters.type);
  if (filters.price !== 'any') params.set('price', filters.price);
  if (filters.status !== 'any') params.set('status', filters.status);
  if (filters.bedrooms) params.set('beds', filters.bedrooms);
  if (filters.bathrooms) params.set('baths', filters.bathrooms);
  if (filters.minSize) params.set('size', filters.minSize);
  if (filters.q) params.set('q', filters.q);
  return params;
};

export const filterProperties = (list: Property[], filters: Filters): Property[] => {
  const band = PRICE_BANDS.find((item) => item.value === filters.price) ?? PRICE_BANDS[0];
  const minSize = Number.parseInt(filters.minSize, 10);

  return list.filter((property) => {
    if (filters.location) {
      const location = filters.location.toLowerCase();
      const matchesCity = location === 'dubai, uae';
      if (
        !matchesCity &&
        !property.location.toLowerCase().includes(location) &&
        !property.community.toLowerCase().includes(location)
      ) {
        return false;
      }
    }
    if (filters.type && property.type !== filters.type) return false;
    if (filters.status !== 'any' && property.status !== filters.status) return false;
    if (band.value !== 'any' && (property.price < band.min || property.price >= band.max)) {
      return false;
    }
    if (filters.bedrooms) {
      const beds = Number.parseInt(filters.bedrooms, 10);
      if (filters.bedrooms === '4' ? property.bedrooms < 4 : property.bedrooms !== beds) return false;
    }
    if (filters.bathrooms) {
      const baths = Number.parseInt(filters.bathrooms, 10);
      if (property.bathrooms < baths) return false;
    }
    if (!Number.isNaN(minSize) && property.areaSqft < minSize) return false;
    if (filters.q) {
      const haystack = [
        property.title,
        property.location,
        property.community,
        property.type,
        property.status,
        property.description,
      ]
        .join(' ')
        .toLowerCase();
      const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
      if (!terms.every((term) => haystack.includes(term))) return false;
    }
    return true;
  });
};

export const countActiveFilters = (filters: Filters) =>
  [
    filters.location,
    filters.type,
    filters.price !== 'any' ? filters.price : '',
    filters.status !== 'any' ? filters.status : '',
    filters.bedrooms,
    filters.bathrooms,
    filters.minSize,
  ].filter(Boolean).length;
