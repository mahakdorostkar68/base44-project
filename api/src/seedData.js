// Seed data for the AURELIA storefront. Images live in web/public/images.
const img = (name) => `/images/${name}`;

export const categories = [
  { slug: 'rings', name: 'Rings', tagline: 'A quiet statement', image: img('cat-rings.jpg'), sort_order: 1,
    description: 'Sculptural bands and solitaires, designed to be worn every day and kept forever.' },
  { slug: 'necklaces', name: 'Necklaces', tagline: 'Close to the heart', image: img('cat-necklaces.jpg'), sort_order: 2,
    description: 'Fine chains and pendants that catch the light with the smallest movement.' },
  { slug: 'earrings', name: 'Earrings', tagline: 'Light as a whisper', image: img('cat-earrings.jpg'), sort_order: 3,
    description: 'From whisper-thin hoops to pearl drops — pieces that frame the face.' },
  { slug: 'bracelets', name: 'Bracelets', tagline: 'A golden gesture', image: img('cat-bracelets.jpg'), sort_order: 4,
    description: 'Cuffs, bangles and fine chains for a wrist that is never quite bare.' },
  { slug: 'wedding', name: 'Wedding', tagline: 'For the promise', image: img('cat-wedding.jpg'), sort_order: 5,
    description: 'Bands and bridal pieces made for the day you will never stop retelling.' },
  { slug: 'mens', name: 'Men’s Collection', tagline: 'Understated by design', image: img('cat-mens.jpg'), sort_order: 6,
    description: 'Signets, chains and brushed gold, considered for a quieter kind of luxury.' },
  { slug: 'gifts', name: 'Gifts', tagline: 'Chosen with care', image: img('cat-gifts.jpg'), sort_order: 7,
    description: 'Thoughtful pieces, wrapped in our signature ivory box with a hand-written note.' },
];

const gold = [
  { name: '18k Yellow Gold', hex: '#C9A227' },
  { name: 'White Gold', hex: '#D9D9D6' },
  { name: 'Rose Gold', hex: '#D8A08A' },
];

const ringSizes = ['5', '6', '7', '8', '9'];
const chainLengths = ['16"', '18"', '20"'];
const braceletSizes = ['S', 'M', 'L'];

export const products = [
  {
    slug: 'classic-solitaire-ring',
    name: 'Classic Solitaire Ring',
    category_slugs: ['rings', 'wedding'],
    price: 1450, compare_at_price: 1790, rating: 4.9, review_count: 128,
    material: '18k Gold · 0.50ct Diamond', jewelry_type: 'Ring', badge: 'Bestseller',
    description:
      'The ring we return to again and again. A single brilliant-cut diamond is held in a slender four-claw setting, lifted just high enough to catch every angle of light. The band is hand-polished to a soft mirror finish.',
    details:
      'Solid 18k gold. 0.50ct brilliant-cut lab-grown diamond, colour F, clarity VS1. Band width 2.1mm. Hand-finished in our Antwerp atelier. Complimentary resizing within 60 days.',
    images: [img('p-solitaire-ring.jpg'), img('macro-diamond.jpg'), img('cat-rings.jpg')],
    sizes: ringSizes, colors: gold, stock: 12, featured: true,
  },
  {
    slug: 'heart-pendant-necklace',
    name: 'Heart Pendant Necklace',
    category_slugs: ['necklaces', 'gifts'],
    price: 620, compare_at_price: 780, rating: 4.8, review_count: 96,
    material: '18k Gold Vermeil', jewelry_type: 'Necklace', badge: 'Bestseller',
    description:
      'A softly drawn heart, no wider than a fingernail, suspended on a whisper of a chain. It sits just below the collarbone — close enough to be noticed, quiet enough to be worn every day.',
    details:
      '18k gold vermeil over recycled sterling silver. Pendant 9mm. Adjustable 16–18" cable chain with lobster clasp. Engravable on the reverse.',
    images: [img('p-heart-pendant.jpg'), img('macro-gold.jpg'), img('cat-necklaces.jpg')],
    sizes: chainLengths, colors: gold, stock: 34, featured: true,
  },
  {
    slug: 'diamond-hoop-earrings',
    name: 'Diamond Hoop Earrings',
    category_slugs: ['earrings'],
    price: 980, compare_at_price: null, rating: 4.9, review_count: 74,
    material: '18k Gold · Pavé Diamond', jewelry_type: 'Earrings', badge: 'New',
    description:
      'The hoop, refined. A slim circle of gold set with a continuous line of pavé diamonds so fine they read as a single sweep of light.',
    details:
      'Solid 18k gold. 0.18ct total pavé diamonds. 14mm outer diameter. Hinged snap closure. Sold as a pair.',
    images: [img('p-diamond-hoops.jpg'), img('macro-diamond.jpg'), img('cat-earrings.jpg')],
    sizes: ['One size'], colors: gold, stock: 8, featured: true,
  },
  {
    slug: 'tennis-bracelet',
    name: 'Tennis Bracelet',
    category_slugs: ['bracelets'],
    price: 2190, compare_at_price: 2450, rating: 5.0, review_count: 41,
    material: 'White Gold · Lab Diamond', jewelry_type: 'Bracelet', badge: 'Bestseller',
    description:
      'Thirty-two diamonds in a continuous line, each held in its own setting so the bracelet moves like water on the wrist. An heirloom in the making.',
    details:
      '18k white gold. 1.60ct total brilliant-cut lab-grown diamonds. 17.5cm length. Double safety clasp. Presented in our ivory keepsake box.',
    images: [img('p-tennis-bracelet.jpg'), img('macro-diamond.jpg'), img('cat-bracelets.jpg')],
    sizes: ['16cm', '17.5cm', '19cm'], colors: [{ name: 'White Gold', hex: '#D9D9D6' }], stock: 4, featured: true,
  },
  {
    slug: 'pearl-elegance-necklace',
    name: 'Pearl Elegance Necklace',
    category_slugs: ['necklaces', 'wedding'],
    price: 540, compare_at_price: null, rating: 4.7, review_count: 63,
    material: 'Freshwater Pearl · 18k Gold', jewelry_type: 'Necklace', badge: null,
    description:
      'Hand-knotted freshwater pearls with a warm, almost candle-lit lustre, finished with a small gold clasp. The most quietly bridal piece we make.',
    details:
      '7–8mm freshwater pearls, hand-knotted on silk thread. 18k gold clasp. 45cm length. Each pearl is individually selected for lustre and shape.',
    images: [img('p-pearl-necklace.jpg'), img('macro-gold.jpg'), img('cat-wedding.jpg')],
    sizes: ['42cm', '45cm', '50cm'], colors: [{ name: 'Ivory Pearl', hex: '#F2EDE4' }], stock: 21, featured: false,
  },
  {
    slug: 'golden-signature-ring',
    name: 'Golden Signature Ring',
    category_slugs: ['rings'],
    price: 760, compare_at_price: 890, rating: 4.8, review_count: 52,
    material: '18k Gold', jewelry_type: 'Ring', badge: null,
    description:
      'A wide, softly domed band with a brushed finish that warms against the skin. Our most tactile piece — designed to be turned between the fingers.',
    details:
      'Solid 18k gold, 6mm band. Brushed exterior, polished interior. Made to order in three widths.',
    images: [img('p-signature-ring.jpg'), img('macro-gold.jpg'), img('cat-rings.jpg')],
    sizes: ringSizes, colors: gold, stock: 15, featured: false,
  },
  {
    slug: 'timeless-gold-bracelet',
    name: 'Timeless Gold Bracelet',
    category_slugs: ['bracelets', 'gifts'],
    price: 890, compare_at_price: null, rating: 4.9, review_count: 88,
    material: '18k Gold Vermeil', jewelry_type: 'Bracelet', badge: 'Bestseller',
    description:
      'A flat cuff with a mirror-polished surface that reflects whatever it rests against. Slips on in one movement, stays on for years.',
    details:
      '18k gold vermeil over recycled sterling silver. 5mm width. Open cuff, gently adjustable. Water-resistant finish.',
    images: [img('p-gold-bracelet.jpg'), img('macro-gold.jpg'), img('cat-bracelets.jpg')],
    sizes: braceletSizes, colors: gold, stock: 26, featured: true,
  },
  {
    slug: 'celestial-diamond-pendant',
    name: 'Celestial Diamond Pendant',
    category_slugs: ['necklaces', 'gifts'],
    price: 1120, compare_at_price: 1290, rating: 4.9, review_count: 37,
    material: '18k Gold · 0.20ct Diamond', jewelry_type: 'Necklace', badge: 'New',
    description:
      'A small star, hand-set with a single diamond, hung on the finest chain we make. Wear it alone or layered with the Heart Pendant.',
    details:
      'Solid 18k gold. 0.20ct brilliant-cut diamond. Pendant 11mm. 18" chain with 2" extender.',
    images: [img('p-celestial-pendant.jpg'), img('macro-diamond.jpg'), img('cat-necklaces.jpg')],
    sizes: chainLengths, colors: gold, stock: 11, featured: true,
  },
  {
    slug: 'emerald-halo-ring',
    name: 'Emerald Halo Ring',
    category_slugs: ['rings', 'wedding'],
    price: 2480, compare_at_price: null, rating: 5.0, review_count: 22,
    material: '18k Gold · Colombian Emerald', jewelry_type: 'Ring', badge: null,
    description:
      'An emerald-cut stone of deep, garden green, framed by a halo of brilliant diamonds. A ring that is impossible to wear quietly.',
    details:
      '18k gold. 1.10ct emerald-cut Colombian emerald. 0.30ct total halo diamonds. Size 6 in stock, other sizes made to order in 3 weeks.',
    images: [img('p-emerald-ring.jpg'), img('macro-diamond.jpg'), img('cat-rings.jpg')],
    sizes: ringSizes, colors: [{ name: '18k Yellow Gold', hex: '#C9A227' }], stock: 3, featured: false,
  },
  {
    slug: 'baroque-pearl-drop-earrings',
    name: 'Baroque Pearl Drop Earrings',
    category_slugs: ['earrings', 'wedding'],
    price: 680, compare_at_price: 820, rating: 4.7, review_count: 45,
    material: 'Baroque Pearl · 18k Gold', jewelry_type: 'Earrings', badge: null,
    description:
      'No two pairs are alike. Each baroque pearl is chosen for its irregular silhouette and set beneath a small gold cap.',
    details:
      'Freshwater baroque pearls, 12–14mm. 18k gold vermeil fittings. 3cm total drop. Butterfly closure.',
    images: [img('p-pearl-drops.jpg'), img('macro-gold.jpg'), img('cat-earrings.jpg')],
    sizes: ['One size'], colors: [{ name: 'Ivory Pearl', hex: '#F2EDE4' }], stock: 18, featured: false,
  },
  {
    slug: 'layered-chain-necklace',
    name: 'Layered Chain Necklace',
    category_slugs: ['necklaces'],
    price: 420, compare_at_price: null, rating: 4.6, review_count: 71,
    material: '18k Gold Vermeil', jewelry_type: 'Necklace', badge: null,
    description:
      'Three fine chains — curb, rope and box — pre-layered at exactly the right intervals, so the effect looks effortless.',
    details:
      '18k gold vermeil. Chains at 16", 17" and 18". Single clasp with a small extender. Nickel free.',
    images: [img('p-layered-chain.jpg'), img('macro-gold.jpg'), img('cat-necklaces.jpg')],
    sizes: ['One size'], colors: gold, stock: 40, featured: false,
  },
  {
    slug: 'heritage-signet-ring',
    name: 'Heritage Signet Ring',
    category_slugs: ['rings', 'mens'],
    price: 940, compare_at_price: null, rating: 4.8, review_count: 33,
    material: '18k Gold', jewelry_type: 'Ring', badge: null,
    description:
      'A softened oval face, brushed and left blank for your own initials — or nothing at all. Proportion is everything here.',
    details:
      'Solid 18k gold. 11 × 9mm oval face. Brushed finish. Complimentary hand engraving in our house italic.',
    images: [img('p-signet-ring.jpg'), img('macro-gold.jpg'), img('cat-mens.jpg')],
    sizes: ['8', '9', '10', '11', '12'], colors: gold, stock: 9, featured: false,
  },
  {
    slug: 'pearl-stud-earrings',
    name: 'Pearl Stud Earrings',
    category_slugs: ['earrings', 'gifts'],
    price: 390, compare_at_price: 460, rating: 4.9, review_count: 156,
    material: 'Freshwater Pearl · 18k Gold', jewelry_type: 'Earrings', badge: null,
    description:
      'The pair that goes with everything. Two perfectly matched pearls, 8mm, on discreet gold posts.',
    details:
      '8mm freshwater pearls. 18k gold posts and butterfly backs. Nickel free. Presented in a pair of ivory pouches.',
    images: [img('p-pearl-studs.jpg'), img('macro-gold.jpg'), img('cat-gifts.jpg')],
    sizes: ['One size'], colors: [{ name: 'Ivory Pearl', hex: '#F2EDE4' }], stock: 52, featured: false,
  },
  {
    slug: 'delicate-chain-anklet',
    name: 'Delicate Chain Anklet',
    category_slugs: ['bracelets'],
    price: 310, compare_at_price: null, rating: 4.5, review_count: 28,
    material: '18k Gold Vermeil', jewelry_type: 'Anklet', badge: null,
    description:
      'A barely-there chain with three tiny charms that move as you walk. Summer, in a box.',
    details:
      '18k gold vermeil. 23cm with 3cm extender. Three 3mm charms. Water-resistant.',
    images: [img('p-anklet.jpg'), img('macro-gold.jpg'), img('cat-bracelets.jpg')],
    sizes: ['One size'], colors: gold, stock: 30, featured: false,
  },
  {
    slug: 'eternity-diamond-band',
    name: 'Eternity Diamond Band',
    category_slugs: ['wedding', 'rings'],
    price: 1890, compare_at_price: 2100, rating: 5.0, review_count: 19,
    material: 'Rose Gold · Pavé Diamond', jewelry_type: 'Ring', badge: null,
    description:
      'Diamonds set the whole way around, so the promise has no beginning and no end. Slim enough to stack, weighty enough to matter.',
    details:
      '18k rose gold. 0.75ct total brilliant-cut diamonds, colour F, clarity VS. 2.4mm band. Made to order in 2 weeks.',
    images: [img('p-eternity-band.jpg'), img('macro-diamond.jpg'), img('cat-wedding.jpg')],
    sizes: ringSizes, colors: [{ name: 'Rose Gold', hex: '#D8A08A' }, { name: 'White Gold', hex: '#D9D9D6' }], stock: 6, featured: false,
  },
  {
    slug: 'brushed-gold-bangle',
    name: 'Brushed Gold Bangle',
    category_slugs: ['bracelets', 'mens'],
    price: 580, compare_at_price: null, rating: 4.6, review_count: 64,
    material: '18k Gold Vermeil', jewelry_type: 'Bracelet', badge: null,
    description:
      'A solid, weighty bangle with a brushed surface that softens with wear. The kind of piece that becomes a signature.',
    details:
      '18k gold vermeil over recycled sterling silver. 4mm round profile. 62mm inner diameter. Slip-on.',
    images: [img('p-gold-bangle.jpg'), img('macro-gold.jpg'), img('cat-mens.jpg')],
    sizes: ['One size'], colors: gold, stock: 24, featured: false,
  },
];

export const testimonials = [
  { author: 'Isabella M.', initials: 'IM', rating: 5, location: 'London',
    body: 'Absolutely stunning quality! The ring is even more beautiful in person. The packaging alone made me tear up.' },
  { author: 'Charlotte D.', initials: 'CD', rating: 5, location: 'Paris',
    body: 'Elegant design and excellent customer service. Highly recommended — I have since ordered two more pieces.' },
  { author: 'Amelia R.', initials: 'AR', rating: 5, location: 'New York',
    body: 'The perfect gift for my anniversary. She loved it! It arrived beautifully wrapped and a day early.' },
  { author: 'Sofia L.', initials: 'SL', rating: 5, location: 'Milan',
    body: 'I wear the pearl necklace almost every day and it still looks as new as the first morning.' },
];

export const discounts = [
  { code: 'AURELIA10', type: 'percent', value: 10, min_subtotal: 0, active: true },
  { code: 'FIRSTLIGHT', type: 'percent', value: 15, min_subtotal: 500, active: true },
  { code: 'GIFT50', type: 'fixed', value: 50, min_subtotal: 400, active: true },
];
