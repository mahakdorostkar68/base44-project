import type { Property } from '../data/properties';

export const formatAED = (value: number) => `AED ${value.toLocaleString('en-US')}`;

export const propertyPrice = (property: Property) => formatAED(property.price);

export const priceSuffix = (property: Property) =>
  property.status === 'For Rent' ? '/ year' : '';

export const bedroomLabel = (bedrooms: number) =>
  bedrooms === 0 ? 'Studio' : `${bedrooms} ${bedrooms === 1 ? 'Bed' : 'Beds'}`;

export const bathroomLabel = (bathrooms: number) =>
  `${bathrooms} ${bathrooms === 1 ? 'Bath' : 'Baths'}`;

export const areaLabel = (areaSqft: number) => `${areaSqft.toLocaleString('en-US')} sq ft`;

export const compactAED = (value: number) => {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `AED ${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  if (value >= 1_000) return `AED ${Math.round(value / 1_000)}K`;
  return `AED ${value}`;
};
