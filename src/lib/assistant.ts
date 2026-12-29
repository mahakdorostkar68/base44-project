import { properties, type Property } from '../data/properties';
import { formatAED } from './format';

const LOCATION_TOKENS: { token: string; match: string }[] = [
  { token: 'marina', match: 'Dubai Marina' },
  { token: 'downtown', match: 'Downtown Dubai' },
  { token: 'burj', match: 'Downtown Dubai' },
  { token: 'palm', match: 'Palm Jumeirah' },
  { token: 'jumeirah', match: 'Palm Jumeirah' },
  { token: 'business bay', match: 'Business Bay' },
  { token: 'ranches', match: 'Arabian Ranches' },
  { token: 'hills', match: 'Dubai Hills Estate' },
];

const TYPE_TOKENS: { token: string; match: Property['type'] }[] = [
  { token: 'penthouse', match: 'Penthouse' },
  { token: 'villa', match: 'Villa' },
  { token: 'townhouse', match: 'Townhouse' },
  { token: 'apartment', match: 'Apartment' },
  { token: 'flat', match: 'Apartment' },
  { token: 'studio', match: 'Apartment' },
  { token: 'office', match: 'Commercial' },
  { token: 'commercial', match: 'Commercial' },
];

export type AssistantResult = {
  text: string;
  matches: Property[];
  relaxed: boolean;
};

/**
 * Deterministic brief matching over the curated inventory.
 * Deliberately rule-based: no external AI service is called.
 */
export function findProperties(query: string): AssistantResult {
  const q = query.toLowerCase();

  const budgetMatch = q.match(/(\d+(?:[.,]\d+)?)\s*(m|million|k|thousand)\b/);
  let budget: number | undefined;
  if (budgetMatch) {
    const amount = Number.parseFloat(budgetMatch[1].replace(',', '.'));
    budget = amount * (budgetMatch[2].startsWith('m') ? 1_000_000 : 1_000);
  }

  const location = LOCATION_TOKENS.find((item) => q.includes(item.token))?.match;
  const type = TYPE_TOKENS.find((item) => q.includes(item.token))?.match;
  const bedsMatch = q.match(/(\d+)\s*(?:-|\s)?bed/);
  const beds = bedsMatch ? Number.parseInt(bedsMatch[1], 10) : undefined;
  const rent = /\brent|rental|lease|tenant/.test(q);
  const sale = !rent && /\bbuy|purchase|for sale|invest/.test(q);

  const score = (property: Property) => {
    let value = 0;
    if (location && property.location === location) value += 3;
    if (type && property.type === type) value += 2;
    if (beds && property.bedrooms >= beds) value += 1;
    if (rent && property.status === 'For Rent') value += 2;
    if (sale && property.status === 'For Sale') value += 1;
    return value;
  };

  const withinBudget = (property: Property) => {
    if (!budget) return true;
    return property.status === 'For Rent' ? property.price <= budget : property.price <= budget * 1.05;
  };

  const strict = properties.filter((property) => {
    if (location && property.location !== location) return false;
    if (type && property.type !== type) return false;
    if (beds && property.bedrooms < beds) return false;
    if (rent && property.status !== 'For Rent') return false;
    if (sale && property.status !== 'For Sale') return false;
    return withinBudget(property);
  });

  const relaxed = strict.length === 0;
  const pool = relaxed
    ? [...properties].sort((a, b) => score(b) - score(a)).filter(withinBudget)
    : strict;

  const matches = (pool.length ? pool : properties).slice(0, 3);

  const brief = [
    location ?? null,
    type ? type.toLowerCase() : null,
    beds ? `${beds}+ bedroom` : null,
    rent ? 'for rent' : sale ? 'for sale' : null,
    budget ? `up to ${formatAED(budget)}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  if (relaxed) {
    return {
      text: brief
        ? `No exact match for ${brief} right now. These are the closest options in the portfolio.`
        : 'No exact match for that brief. These are the closest options in the portfolio.',
      matches,
      relaxed,
    };
  }

  return {
    text: `${strict.length} ${strict.length === 1 ? 'property matches' : 'properties match'}${
      brief ? `: ${brief}` : ''
    }.`,
    matches,
    relaxed,
  };
}

export const assistantPrompts = [
  'Luxury apartment in Dubai Marina under AED 3 million',
  'Villa on Palm Jumeirah',
  'Rental in Downtown Dubai',
  'Penthouse with a Burj Khalifa view',
];
