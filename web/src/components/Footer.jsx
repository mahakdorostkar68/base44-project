import { Link } from 'react-router-dom';
import {
  IconFacebook, IconInstagram, IconLock, IconPinterest, IconTikTok, IconYouTube,
} from './Icons';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      ['All products', '/shop'],
      ['Rings', '/collections/rings'],
      ['Necklaces', '/collections/necklaces'],
      ['Earrings', '/collections/earrings'],
      ['Bracelets', '/collections/bracelets'],
      ['Wedding', '/collections/wedding'],
      ['Gifts', '/collections/gifts'],
    ],
  },
  {
    title: 'About',
    links: [
      ['Our story', '/about'],
      ['Craftsmanship', '/about#craftsmanship'],
      ['Sustainability', '/about#sustainability'],
      ['Journal', '/journal'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Customer care',
    links: [
      ['FAQs', '/pages/faqs'],
      ['Shipping & delivery', '/pages/shipping'],
      ['Returns & exchanges', '/pages/returns'],
      ['Size guide', '/pages/size-guide'],
      ['Privacy policy', '/pages/privacy'],
      ['Terms of service', '/pages/terms'],
    ],
  },
];

const SOCIALS = [
  ['Instagram', 'https://instagram.com', IconInstagram],
  ['Facebook', 'https://facebook.com', IconFacebook],
  ['Pinterest', 'https://pinterest.com', IconPinterest],
  ['YouTube', 'https://youtube.com', IconYouTube],
  ['TikTok', 'https://tiktok.com', IconTikTok],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div>
          <Link to="/" className="footer__brand">Aurelia</Link>
          <p className="footer__desc">Timeless jewelry for a more beautiful you.</p>
          <div className="footer__social">
            {SOCIALS.map(([label, href, Icon]) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div className="footer__col" key={col.title}>
            <h4>{col.title}</h4>
            {col.links.map(([label, to]) => (
              <Link key={label + to} to={to}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Aurelia Fine Jewelry. All rights reserved.</span>
        <div className="footer__pay" aria-label="Accepted payment methods">
          <span className="pay-chip">Visa</span>
          <span className="pay-chip">Mastercard</span>
          <span className="pay-chip">Amex</span>
          <span className="pay-chip">Apple Pay</span>
          <span className="pay-chip">PayPal</span>
        </div>
        <span className="footer__secure"><IconLock /> Secure checkout</span>
      </div>
    </footer>
  );
}
