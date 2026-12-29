export const benefits = [
  { title: 'Premium Quality', text: 'Details that last.', icon: 'diamond' },
  { title: 'Free Shipping', text: 'On orders over $150.', icon: 'truck' },
  { title: 'Luxury Packaging', text: 'Every detail matters.', icon: 'gift' },
  { title: 'Easy Returns', text: 'Hassle-free shopping.', icon: 'return' },
];

export const values = [
  { title: 'Ethically Sourced', text: 'Carefully selected materials.', icon: 'leaf' },
  { title: 'Certified Quality', text: 'Authenticity guaranteed.', icon: 'shield' },
  { title: 'Sustainable Practices', text: 'A brighter tomorrow.', icon: 'sparkle' },
  { title: 'Trusted by Thousands', text: 'Loved by our customers.', icon: 'heart' },
];

export const testimonials = [
  {
    name: 'Isabella M.', initials: 'IM', location: 'London',
    body: 'Absolutely stunning quality! The ring is even more beautiful in person. The packaging alone made me tear up.',
  },
  {
    name: 'Charlotte D.', initials: 'CD', location: 'Paris',
    body: 'Elegant design and excellent customer service. Highly recommended — I have since ordered two more pieces.',
  },
  {
    name: 'Amelia R.', initials: 'AR', location: 'New York',
    body: 'The perfect gift for my anniversary. She loved it! It arrived beautifully wrapped and a day early.',
  },
  {
    name: 'Sofia L.', initials: 'SL', location: 'Milan',
    body: 'I wear the pearl necklace almost every day and it still looks as new as the first morning.',
  },
  {
    name: 'Marguerite B.', initials: 'MB', location: 'Geneva',
    body: 'Quietly perfect. The kind of piece you reach for without thinking, every single morning.',
  },
];

export const instagramImages = [
  '/images/ig-1.jpg', '/images/ig-2.jpg', '/images/ig-3.jpg',
  '/images/ig-4.jpg', '/images/ig-5.jpg', '/images/ig-6.jpg',
];

export const journalArticles = [
  {
    slug: 'how-to-layer-gold-necklaces',
    title: 'How to Layer Gold Necklaces Like an Editor',
    excerpt: 'Three chains, one clasp, no tangles — our guide to the layered neckline, and the lengths that actually work together.',
    category: 'Styling',
    date: '2026-11-18',
    image: '/images/editorial-1.jpg',
    body: [
      'Layering is less about quantity and more about rhythm. The most convincing necklines are built from three chains of clearly different weights: a fine chain at the collarbone, something with a little movement at the sternum, and a single pendant to close the composition.',
      'Start with length, not with style. Sixteen, eighteen and twenty inches create an even stair of gold; anything closer reads as an accident. If your shortest chain is a choker, keep the next one at least two inches below it.',
      'Metal should agree with itself. Our chains are finished in the same 18k gold, so they warm to the same tone against skin. Mixing white and yellow gold works beautifully — but commit to one as the anchor.',
      'Finally, let the pendant speak last. One pendant, on the longest chain, always. Two competing pendants will argue with each other for the rest of the evening.',
    ],
  },
  {
    slug: 'inside-the-atelier',
    title: 'Inside the Atelier: Eleven Hands, One Ring',
    excerpt: 'From wax model to final polish, a solitaire passes through eleven pairs of hands. We followed one through the workshop.',
    category: 'Craftsmanship',
    date: '2026-10-02',
    image: '/images/editorial-2.jpg',
    body: [
      'The first version of a solitaire is always wax. It is warm, forgiving, and slightly too large — which is exactly why our setters prefer to work at this scale before a single gram of gold is cast.',
      'A diamond is chosen for the setting, never the other way around. Our head setter holds each stone to the window, turns it a quarter turn, and decides whether the stone wants four claws or six.',
      'Setting is the slowest hour of the process. Under a loupe, a claw that looks perfect to the eye can be a fraction too tight, which dulls the light. It is corrected by hand, then checked again.',
      'The final polish happens on a wheel of soft calico, and it is the only stage where the piece looks finished. Eleven people, four days, one ring — and then a box, tied by hand.',
    ],
  },
  {
    slug: 'a-guide-to-gifting-jewelry',
    title: 'A Guide to Gifting Jewelry',
    excerpt: 'What to choose when you are not certain — and how to make the unwrapping part of the gift.',
    category: 'Gifting',
    date: '2026-09-14',
    image: '/images/editorial-3.jpg',
    body: [
      'The safest beautiful gift is a pendant. It asks nothing of sizing, suits almost every neckline, and can be worn the same evening it is given.',
      'If you know they wear rings, a band is the more intimate choice — but confirm the size discreetly. Our atelier offers complimentary resizing within sixty days, which removes most of the risk.',
      'Presentation matters more than people admit. Every Aurelia piece arrives in an ivory box with a silk ribbon and a hand-written card; write something in it. The words outlast the paper.',
      'When in doubt, choose the piece you would want them to still be wearing in twenty years. That instinct is almost never wrong.',
    ],
  },
];

export const policies = {
  faqs: {
    title: 'Frequently Asked Questions',
    intro: 'Everything you might want to know before, during and after your order.',
    sections: [
      { h: 'Orders & shipping', items: [
        'Orders placed before 2pm CET are dispatched the same working day from our Antwerp atelier.',
        'Standard delivery takes 4–6 working days and is complimentary on orders over $150. Express delivery arrives in 1–2 working days.',
        'Every parcel is fully insured and requires a signature on delivery.',
      ] },
      { h: 'Sizing & adjustments', items: [
        'Rings can be resized once, free of charge, within 60 days of delivery.',
        'Necklace chains include a 2" extender unless stated otherwise, so one length suits most.',
        'Our client care team can advise on sizing before you order — simply write to care@aurelia.com.',
      ] },
      { h: 'Care', items: [
        'Store each piece separately in its pouch to avoid scratching.',
        'Remove jewelry before swimming, showering or applying perfume.',
        'Pearls should be wiped with a soft, dry cloth and kept away from direct heat.',
      ] },
    ],
  },
  shipping: {
    title: 'Shipping & Delivery',
    intro: 'Insured, tracked and beautifully packed — from our atelier to your door.',
    sections: [
      { h: 'Rates', items: [
        'Standard delivery (4–6 working days): $12, complimentary over $150.',
        'Express delivery (1–2 working days): $25.',
        'Made-to-order pieces are dispatched within 2–3 weeks; you will be notified the moment they leave the atelier.',
      ] },
      { h: 'Tracking', items: [
        'A tracking link is emailed as soon as your parcel is collected.',
        'All shipments are insured to their full value until signed for.',
      ] },
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    intro: 'Thirty days to change your mind, and a lifetime of care afterwards.',
    sections: [
      { h: 'Our policy', items: [
        'Unworn pieces may be returned within 30 days of delivery for a full refund.',
        'Engraved and made-to-order pieces are final sale, though we will always help with resizing.',
        'Returns are complimentary within the EU, UK and US — request a label from care@aurelia.com.',
      ] },
      { h: 'Exchanges', items: [
        'Exchanges are processed within 48 hours of receipt.',
        'If your piece arrives damaged, contact us within 48 hours and we will replace it immediately.',
      ] },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'We collect the minimum required to send you beautiful things, and nothing more.',
    sections: [
      { h: 'What we collect', items: [
        'Contact and delivery details you provide when ordering or subscribing.',
        'Order history, so that we can service repairs and returns.',
        'No payment card details are ever stored on our servers.',
      ] },
      { h: 'Your rights', items: [
        'You may request a copy or deletion of your data at any time by writing to privacy@aurelia.com.',
        'You can unsubscribe from our letters with one click in any email.',
      ] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'The straightforward agreement between you and Aurelia Fine Jewelry.',
    sections: [
      { h: 'Orders', items: [
        'All prices are shown in US dollars and include applicable taxes unless stated otherwise.',
        'We reserve the right to cancel an order where a pricing error has occurred.',
      ] },
      { h: 'Intellectual property', items: [
        'All designs, photography and text on this site are the property of Aurelia Fine Jewelry.',
        'Our pieces may not be reproduced without written permission.',
      ] },
    ],
  },
};

export const sizeGuide = {
  rings: [
    ['US', '5', '6', '7', '8', '9'],
    ['UK', 'J', 'L', 'N', 'P', 'R'],
    ['Inner diameter (mm)', '15.7', '16.5', '17.3', '18.1', '18.9'],
  ],
  chains: [
    ['16"', 'Sits at the base of the throat'],
    ['18"', 'Rests just below the collarbone'],
    ['20"', 'Falls to the top of the chest'],
  ],
};
