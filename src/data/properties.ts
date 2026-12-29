export type PropertyStatus = 'For Sale' | 'For Rent';

export type PropertyType =
  | 'Apartment'
  | 'Villa'
  | 'Penthouse'
  | 'Townhouse'
  | 'Commercial';

export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  community: string;
  type: PropertyType;
  status: PropertyStatus;
  /** Listed price in AED. Rent listings are annual figures. */
  price: number;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  amenities: string[];
  specs: { label: string; value: string }[];
  pin: { x: number; y: number };
  featured: boolean;
  reference: string;
};

export const LOCATIONS = [
  'Dubai, UAE',
  'Dubai Marina',
  'Downtown Dubai',
  'Palm Jumeirah',
  'Business Bay',
  'Arabian Ranches',
  'Dubai Hills Estate',
] as const;

export const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Villa',
  'Penthouse',
  'Townhouse',
  'Commercial',
];

export type PriceBandValue = 'any' | '500k-1m' | '1m-3m' | '3m-5m' | '5m+';

export const PRICE_BANDS: {
  value: PriceBandValue;
  label: string;
  min: number;
  max: number;
}[] = [
  { value: 'any', label: 'Any Price', min: 0, max: Number.POSITIVE_INFINITY },
  { value: '500k-1m', label: 'AED 500K - 1M', min: 500_000, max: 1_000_000 },
  { value: '1m-3m', label: 'AED 1M - 3M', min: 1_000_000, max: 3_000_000 },
  { value: '3m-5m', label: 'AED 3M - 5M', min: 3_000_000, max: 5_000_000 },
  { value: '5m+', label: 'AED 5M+', min: 5_000_000, max: Number.POSITIVE_INFINITY },
];

export const properties: Property[] = [
  {
    id: 'p1',
    slug: 'luxury-2-bedroom-apartment-dubai-marina',
    title: 'Luxury 2 Bedroom Apartment',
    location: 'Dubai Marina',
    community: 'Marina Gate, Dubai Marina',
    type: 'Apartment',
    status: 'For Sale',
    price: 3_200_000,
    bedrooms: 2,
    bathrooms: 2,
    areaSqft: 1_250,
    image: '/images/dubai-skyline-dusk.jpg',
    gallery: ['/images/dubai-skyline-dusk.jpg', '/images/living-01.jpg', '/images/bedroom.jpg', '/images/bathroom.jpg'],
    description:
      'A bright, corner residence on the twenty-eighth floor of Marina Gate, framed by floor-to-ceiling glass and uninterrupted views of the yacht harbour. Interiors are finished in pale oak, brushed brass and honed stone, with a generous open living space that opens onto a full-width balcony.',
    highlights: [
      'Full marina and sea views',
      'Corner unit with dual aspect',
      'Private balcony with glass balustrade',
      'Fitted kitchen by Poliform',
      'Two covered parking bays',
      'Access to infinity pool and spa',
    ],
    amenities: ['Infinity pool', 'Spa & sauna', '24h concierge', 'Gymnasium', 'Kids club', 'Retail promenade'],
    specs: [
      { label: 'Reference', value: 'BN-MR-1028' },
      { label: 'Building', value: 'Marina Gate II' },
      { label: 'Floor', value: '28 of 44' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'Service charge', value: 'AED 18 / sq ft' },
    ],
    pin: { x: 30, y: 64 },
    featured: true,
    reference: 'BN-MR-1028',
  },
  {
    id: 'p2',
    slug: 'signature-villa-palm-jumeirah',
    title: 'Signature Villa',
    location: 'Palm Jumeirah',
    community: 'Signature Villas, Palm Jumeirah',
    type: 'Villa',
    status: 'For Sale',
    price: 12_500_000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqft: 4_200,
    image: '/images/palm-villa.jpg',
    gallery: ['/images/palm-villa.jpg', '/images/living-01.jpg', '/images/kitchen.jpg', '/images/bathroom-02.jpg'],
    description:
      'A remodelled signature villa on the west crescent with a private beach frontage and a double-height living room opening to the garden. Warm travertine, oak joinery and a restrained palette give the house a calm, gallery-like quality.',
    highlights: [
      'Private beach access',
      'Double-height living room',
      'Heated infinity pool',
      'Landscaped garden with majlis',
      'Driver and staff quarters',
      'Skyline and sunset views',
    ],
    amenities: ['Private beach', 'Infinity pool', 'Majlis', 'Home cinema', 'Staff quarters', 'Smart home system'],
    specs: [
      { label: 'Reference', value: 'BN-PJ-0412' },
      { label: 'Plot', value: '9,300 sq ft' },
      { label: 'Furnishing', value: 'Furnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Sea & skyline' },
      { label: 'Parking', value: '3 cars' },
    ],
    pin: { x: 18, y: 46 },
    featured: true,
    reference: 'BN-PJ-0412',
  },
  {
    id: 'p3',
    slug: '1-bedroom-apartment-downtown-dubai',
    title: '1 Bedroom Apartment',
    location: 'Downtown Dubai',
    community: 'Burj Views, Downtown Dubai',
    type: 'Apartment',
    status: 'For Rent',
    price: 180_000,
    bedrooms: 1,
    bathrooms: 1,
    areaSqft: 850,
    image: '/images/burj-khalifa.jpg',
    gallery: ['/images/burj-khalifa.jpg', '/images/living-02.jpg', '/images/bedroom-02.jpg', '/images/kitchen-02.jpg'],
    description:
      'A quiet one-bedroom residence a short walk from Burj Khalifa, with direct views over the Dubai Fountain. Fully furnished in a warm, minimal style, ideal for a single professional or a pied-à-terre in the city.',
    highlights: [
      'Burj Khalifa and fountain views',
      'Fully furnished',
      'Walk to Dubai Mall',
      'Chiller free',
      'One parking bay',
      'Flexible 1 or 2 cheque',
    ],
    amenities: ['Shared pool', 'Gym', 'Concierge', 'Covered parking', 'Visitor parking', 'Retail below'],
    specs: [
      { label: 'Reference', value: 'BN-DT-2210' },
      { label: 'Floor', value: '22 of 34' },
      { label: 'Furnishing', value: 'Fully furnished' },
      { label: 'Cheques', value: '1 - 4' },
      { label: 'View', value: 'Fountain' },
      { label: 'Chiller', value: 'Included' },
    ],
    pin: { x: 54, y: 40 },
    featured: true,
    reference: 'BN-DT-2210',
  },
  {
    id: 'p4',
    slug: '4-bedroom-villa-dubai-hills-estate',
    title: '4 Bedroom Villa',
    location: 'Dubai Hills Estate',
    community: 'Sidra, Dubai Hills Estate',
    type: 'Villa',
    status: 'For Sale',
    price: 7_800_000,
    bedrooms: 4,
    bathrooms: 5,
    areaSqft: 5_500,
    image: '/images/hills-villa.jpg',
    gallery: ['/images/hills-villa.jpg', '/images/living-04.jpg', '/images/kitchen.jpg', '/images/bedroom.jpg'],
    description:
      'A contemporary family villa in Sidra, arranged around a shaded courtyard and a long swimming pool. Generous glazing connects the living spaces to the garden, while the first floor holds four en-suite bedrooms and a family lounge.',
    highlights: [
      'Courtyard and pool deck',
      'Four en-suite bedrooms',
      'Golf course proximity',
      'Family lounge upstairs',
      'Maid and driver rooms',
      'Landscaped plot',
    ],
    amenities: ['Private pool', 'Landscaped garden', 'Maid room', 'Covered parking', 'Community park', 'Golf club nearby'],
    specs: [
      { label: 'Reference', value: 'BN-DH-3390' },
      { label: 'Plot', value: '7,400 sq ft' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Garden' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 64, y: 74 },
    featured: true,
    reference: 'BN-DH-3390',
  },
  {
    id: 'p5',
    slug: 'sky-penthouse-downtown-dubai',
    title: 'Sky Penthouse',
    location: 'Downtown Dubai',
    community: 'The Address Sky View',
    type: 'Penthouse',
    status: 'For Sale',
    price: 9_400_000,
    bedrooms: 3,
    bathrooms: 4,
    areaSqft: 3_100,
    image: '/images/apartment-tower.jpg',
    gallery: ['/images/apartment-tower.jpg', '/images/living-03.jpg', '/images/dining.jpg', '/images/bathroom.jpg'],
    description:
      'A duplex penthouse above the Sky View podium with a private roof terrace facing Burj Khalifa. Dark timber, stone and a muted metallic palette create a residence that feels more like a private club than an apartment.',
    highlights: [
      'Private roof terrace',
      'Duplex layout',
      'Direct Burj Khalifa view',
      'Private lift lobby',
      'Hotel services available',
      'Two parking bays',
    ],
    amenities: ['Rooftop pool', 'Hotel services', 'Spa', 'Valet parking', 'Private lift', 'Concierge'],
    specs: [
      { label: 'Reference', value: 'BN-DT-5501' },
      { label: 'Floors', value: '54 - 55' },
      { label: 'Furnishing', value: 'Furnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'Terrace', value: '1,100 sq ft' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 50, y: 36 },
    featured: false,
    reference: 'BN-DT-5501',
  },
  {
    id: 'p6',
    slug: 'marina-view-apartment-dubai-marina',
    title: 'Marina View Apartment',
    location: 'Dubai Marina',
    community: 'Marina Promenade',
    type: 'Apartment',
    status: 'For Sale',
    price: 950_000,
    bedrooms: 1,
    bathrooms: 1,
    areaSqft: 780,
    image: '/images/burj-al-arab.jpg',
    gallery: ['/images/burj-al-arab.jpg', '/images/bedroom.jpg', '/images/living-02.jpg', '/images/dubai-skyline-dusk.jpg'],
    description:
      'An efficient one-bedroom apartment on the promenade with a wide marina outlook and a shaded balcony. A straightforward investment with strong short-let performance in one of the city\u2019s most liquid buildings.',
    highlights: [
      'Marina promenade frontage',
      'Shaded balcony',
      'High short-let yield',
      'Fully fitted kitchen',
      'One parking bay',
      'Ready to rent',
    ],
    amenities: ['Shared pool', 'Gym', 'Concierge', 'Parking', 'Promenade access', 'Retail below'],
    specs: [
      { label: 'Reference', value: 'BN-MR-1874' },
      { label: 'Floor', value: '18 of 32' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Marina' },
      { label: 'Service charge', value: 'AED 16 / sq ft' },
    ],
    pin: { x: 34, y: 60 },
    featured: false,
    reference: 'BN-MR-1874',
  },
  {
    id: 'p7',
    slug: 'waterfront-townhouse-arabian-ranches',
    title: 'Waterfront Townhouse',
    location: 'Arabian Ranches',
    community: 'Al Reem, Arabian Ranches',
    type: 'Townhouse',
    status: 'For Sale',
    price: 4_600_000,
    bedrooms: 3,
    bathrooms: 3,
    areaSqft: 2_600,
    image: '/images/garden-house.jpg',
    gallery: ['/images/garden-house.jpg', '/images/living-04.jpg', '/images/kitchen-02.jpg', '/images/terrace.jpg'],
    description:
      'A three-bedroom townhouse overlooking the lake in Al Reem, with a private garden and a light-filled double reception. Quiet, family-scaled and within walking distance of the community centre.',
    highlights: [
      'Lake-facing garden',
      'Double reception',
      'Upgraded kitchen',
      'Private garden',
      'Community pool nearby',
      'Two parking bays',
    ],
    amenities: ['Private garden', 'Community pool', 'Parks', 'Retail centre', 'Schools nearby', 'Parking'],
    specs: [
      { label: 'Reference', value: 'BN-AR-0620' },
      { label: 'Plot', value: '3,100 sq ft' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Lake' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 76, y: 62 },
    featured: false,
    reference: 'BN-AR-0620',
  },
  {
    id: 'p8',
    slug: 'business-bay-studio-business-bay',
    title: 'Designer Studio',
    location: 'Business Bay',
    community: 'Aykon City, Business Bay',
    type: 'Apartment',
    status: 'For Rent',
    price: 85_000,
    bedrooms: 0,
    bathrooms: 1,
    areaSqft: 520,
    image: '/images/twilight-house.jpg',
    gallery: ['/images/twilight-house.jpg', '/images/living-03.jpg', '/images/bathroom.jpg', '/images/dining.jpg'],
    description:
      'A compact, well-planned studio with a canal outlook, delivered furnished and ready to move into. Suited to a first rental or a lock-up-and-leave base in the centre of the city.',
    highlights: [
      'Canal views',
      'Furnished and ready',
      'Walk to Business Bay metro',
      'Built-in storage',
      'Chiller free',
      'One parking bay',
    ],
    amenities: ['Shared pool', 'Gym', 'Concierge', 'Parking', 'Metro nearby', 'Retail below'],
    specs: [
      { label: 'Reference', value: 'BN-BB-0904' },
      { label: 'Floor', value: '9 of 40' },
      { label: 'Furnishing', value: 'Furnished' },
      { label: 'Cheques', value: '1 - 4' },
      { label: 'View', value: 'Canal' },
      { label: 'Chiller', value: 'Included' },
    ],
    pin: { x: 46, y: 30 },
    featured: false,
    reference: 'BN-BB-0904',
  },
  {
    id: 'p9',
    slug: 'beachfront-penthouse-palm-jumeirah',
    title: 'Beachfront Penthouse',
    location: 'Palm Jumeirah',
    community: 'Palm Beach Residences',
    type: 'Penthouse',
    status: 'For Sale',
    price: 18_900_000,
    bedrooms: 5,
    bathrooms: 6,
    areaSqft: 6_800,
    image: '/images/beach-villa.jpg',
    gallery: ['/images/beach-villa.jpg', '/images/living-01.jpg', '/images/bedroom-02.jpg', '/images/bathroom-02.jpg'],
    description:
      'A full-floor penthouse with wrap-around terraces over the Arabian Gulf and the Dubai skyline. Five suites, a private plunge pool and a summer kitchen make this one of the crescent\u2019s most complete residences.',
    highlights: [
      'Full-floor penthouse',
      'Wrap-around terraces',
      'Private plunge pool',
      'Five en-suite bedrooms',
      'Summer kitchen',
      'Direct beach access',
    ],
    amenities: ['Private beach', 'Plunge pool', 'Spa', 'Valet', 'Concierge', 'Private lift'],
    specs: [
      { label: 'Reference', value: 'BN-PJ-7702' },
      { label: 'Floor', value: 'Penthouse' },
      { label: 'Furnishing', value: 'Furnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'Terrace', value: '2,400 sq ft' },
      { label: 'Parking', value: '3 cars' },
    ],
    pin: { x: 22, y: 52 },
    featured: false,
    reference: 'BN-PJ-7702',
  },
  {
    id: 'p10',
    slug: 'executive-office-suite-business-bay',
    title: 'Executive Office Suite',
    location: 'Business Bay',
    community: 'One Business Bay',
    type: 'Commercial',
    status: 'For Rent',
    price: 320_000,
    bedrooms: 0,
    bathrooms: 2,
    areaSqft: 2_400,
    image: '/images/office.jpg',
    gallery: ['/images/office.jpg', '/images/stairs.jpg', '/images/dining.jpg', '/images/apartment-tower.jpg'],
    description:
      'A fitted half-floor office with a reception, two meeting rooms and open-plan desks for twenty-four. Fitted in 2023 with a warm, residential-quality finish that suits an investment or advisory firm.',
    highlights: [
      'Fitted and partitioned',
      'Two meeting rooms',
      '24 workstations',
      'Pantry and reception',
      'Two parking bays',
      'Flexible lease terms',
    ],
    amenities: ['Reception', 'Meeting rooms', 'Pantry', 'Parking', 'Fibre ready', '24h access'],
    specs: [
      { label: 'Reference', value: 'BN-BB-4411' },
      { label: 'Floor', value: '44 of 50' },
      { label: 'Fit-out', value: 'Fitted 2023' },
      { label: 'Lease', value: '1 - 3 years' },
      { label: 'View', value: 'Canal' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 42, y: 26 },
    featured: false,
    reference: 'BN-BB-4411',
  },
  {
    id: 'p11',
    slug: 'ranches-family-villa-arabian-ranches',
    title: 'Ranches Family Villa',
    location: 'Arabian Ranches',
    community: 'Savannah, Arabian Ranches',
    type: 'Villa',
    status: 'For Sale',
    price: 2_850_000,
    bedrooms: 3,
    bathrooms: 4,
    areaSqft: 2_900,
    image: '/images/timber-house.jpg',
    gallery: ['/images/timber-house.jpg', '/images/living-04.jpg', '/images/kitchen.jpg', '/images/bedroom-03.jpg'],
    description:
      'A well-kept three-bedroom villa in Savannah with a mature garden and a shaded terrace. An accessible entry point into one of Dubai\u2019s most established family communities.',
    highlights: [
      'Mature landscaped garden',
      'Shaded terrace',
      'Separate family lounge',
      'Maid room',
      'Community pools',
      'Two parking bays',
    ],
    amenities: ['Private garden', 'Community pool', 'Parks', 'Schools', 'Retail centre', 'Parking'],
    specs: [
      { label: 'Reference', value: 'BN-AR-1150' },
      { label: 'Plot', value: '3,600 sq ft' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Garden' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 80, y: 68 },
    featured: false,
    reference: 'BN-AR-1150',
  },
  {
    id: 'p12',
    slug: 'garden-townhouse-dubai-hills-estate',
    title: 'Garden Townhouse',
    location: 'Dubai Hills Estate',
    community: 'Maple, Dubai Hills Estate',
    type: 'Townhouse',
    status: 'For Sale',
    price: 3_450_000,
    bedrooms: 3,
    bathrooms: 4,
    areaSqft: 2_450,
    image: '/images/facade-house.jpg',
    gallery: ['/images/facade-house.jpg', '/images/kitchen-02.jpg', '/images/living-02.jpg', '/images/terrace.jpg'],
    description:
      'A three-bedroom townhouse in Maple with a private garden and a bright, open ground floor. Close to Dubai Hills Mall and the park, and one of the strongest rental performers in the estate.',
    highlights: [
      'Private garden',
      'Open ground floor',
      'Walk to Dubai Hills Park',
      'Maid room',
      'Two parking bays',
      'Strong rental demand',
    ],
    amenities: ['Private garden', 'Community pool', 'Parks', 'Mall nearby', 'Schools', 'Parking'],
    specs: [
      { label: 'Reference', value: 'BN-DH-2205' },
      { label: 'Plot', value: '2,900 sq ft' },
      { label: 'Furnishing', value: 'Unfurnished' },
      { label: 'Handover', value: 'Ready' },
      { label: 'View', value: 'Garden' },
      { label: 'Parking', value: '2 cars' },
    ],
    pin: { x: 68, y: 78 },
    featured: false,
    reference: 'BN-DH-2205',
  },
];

export const featuredProperties = properties.filter((property) => property.featured);

export const getPropertyBySlug = (slug: string) =>
  properties.find((property) => property.slug === slug);

export const getSimilarProperties = (property: Property, limit = 3) =>
  properties
    .filter((candidate) => candidate.id !== property.id)
    .sort((a, b) => {
      const score = (item: Property) =>
        (item.location === property.location ? 2 : 0) + (item.type === property.type ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
