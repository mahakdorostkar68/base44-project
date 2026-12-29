import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { api } from '../lib/api';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import {
  IconBag, IconChevron, IconClose, IconHeart, IconMenu, IconSearch, IconSparkle, IconUser,
} from './Icons';

const MEGA = {
  shop: {
    columns: [
      {
        title: 'Shop by category',
        links: [
          ['All pieces', '/shop'],
          ['Rings', '/collections/rings'],
          ['Necklaces', '/collections/necklaces'],
          ['Earrings', '/collections/earrings'],
          ['Bracelets', '/collections/bracelets'],
        ],
      },
      {
        title: 'More to explore',
        links: [
          ['Wedding', '/collections/wedding'],
          ['Men’s collection', '/collections/mens'],
          ['Gifts', '/collections/gifts'],
          ['Bestsellers', '/shop?sort=best'],
          ['New arrivals', '/shop?sort=newest'],
        ],
      },
      {
        title: 'Edits',
        links: [
          ['Under $500', '/shop?maxPrice=500'],
          ['The everyday gold', '/shop?material=18k%20Gold'],
          ['Diamond essentials', '/shop?q=diamond'],
          ['Pearl & silk', '/shop?q=pearl'],
        ],
      },
    ],
    feature: { image: '/images/cat-wedding.jpg', eyebrow: 'The Bridal Edit', title: 'Promises, in gold', to: '/collections/wedding' },
  },
  collections: {
    columns: [
      {
        title: 'Collections',
        links: [
          ['The Solitaire Edit', '/collections/rings'],
          ['Golden Hour', '/collections/bracelets'],
          ['Pearl & Silk', '/collections/necklaces'],
          ['Modern Heirlooms', '/collections/wedding'],
        ],
      },
      {
        title: 'Occasions',
        links: [
          ['For the proposal', '/collections/wedding'],
          ['For an anniversary', '/collections/gifts'],
          ['For yourself', '/shop?sort=featured'],
          ['Under $500', '/shop?maxPrice=500'],
        ],
      },
    ],
    feature: { image: '/images/cat-gifts.jpg', eyebrow: 'Gifting', title: 'A gift that lasts', to: '/collections/gifts' },
  },
};

function MegaMenu({ data, onNavigate }) {
  return (
    <div className="mega-wrap">
      <div className="mega" onMouseLeave={onNavigate}>
        <div className="container mega__inner">
          {data.columns.map((col) => (
            <div className="mega__col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map(([label, to]) => (
                <Link className="mega__link" key={to + label} to={to} onClick={onNavigate}>{label}</Link>
              ))}
            </div>
          ))}
          <Link className="mega__feature" to={data.feature.to} onClick={onNavigate}>
            <img src={data.feature.image} alt="" loading="lazy" />
            <div className="mega__feature-copy">
              <span className="eyebrow">{data.feature.eyebrow}</span>
              <h5>{data.feature.title}</h5>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileNav({ open, onClose }) {
  const [section, setSection] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (!open || categories.length) return;
    api.categories().then(setCategories).catch(() => {});
  }, [open, categories.length]);

  const toggle = (key) => setSection((prev) => (prev === key ? null : key));

  return (
    <div className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="mobile-nav__panel">
        <div className="mobile-nav__top">
          <Link to="/" className="header__brand" onClick={onClose}>Aurelia</Link>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            <IconClose />
          </button>
        </div>
        <nav className="mobile-nav__links">
          <Link className="mobile-nav__link" to="/" onClick={onClose}>Home</Link>
          <button type="button" className="mobile-nav__link" onClick={() => toggle('shop')}>
            Shop <IconChevron style={{ transform: section === 'shop' ? 'rotate(90deg)' : 'none', transition: 'transform .3s' }} />
          </button>
          {section === 'shop' && (
            <div className="mobile-nav__sub">
              <Link to="/shop" onClick={onClose}>All pieces</Link>
              {categories.map((c) => (
                <Link key={c.slug} to={`/collections/${c.slug}`} onClick={onClose}>{c.name}</Link>
              ))}
            </div>
          )}
          <Link className="mobile-nav__link" to="/collections" onClick={onClose}>Collections</Link>
          <Link className="mobile-nav__link" to="/about" onClick={onClose}>About</Link>
          <Link className="mobile-nav__link" to="/journal" onClick={onClose}>Journal</Link>
          <Link className="mobile-nav__link" to="/contact" onClick={onClose}>Contact</Link>
        </nav>
        <div className="mobile-nav__foot">
          <Link to="/account" onClick={onClose}>Account</Link>
          <Link to="/wishlist" onClick={onClose}>Wishlist</Link>
          <span>Complimentary shipping over $150</span>
        </div>
      </div>
      <button type="button" className="mobile-nav__scrim" aria-label="Close menu" onClick={onClose} />
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);
  const location = useLocation();
  const { cartCount, openCart, openSearch, wishlist } = useStore();
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMega(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const openMega = (key) => {
    clearTimeout(closeTimer.current);
    setMega(key);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 160);
  };

  return (
    <>
      <div className="announce">
        <div className="container announce__inner">
          <span className="announce__item"><IconSparkle /> Free shipping on orders over $150</span>
          <span className="announce__item announce__item--hide-mobile">Complimentary gift wrapping</span>
          <span className="announce__item announce__item--hide-mobile">A refined jewelry experience</span>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container header__inner">
          <button type="button" className="icon-btn header__burger" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <IconMenu />
          </button>
          <Link to="/" className="header__brand" aria-label="AURELIA home">
            <span>Aurelia</span>
          </Link>

          <nav className="header__nav" aria-label="Main">
            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} to="/" end>Home</NavLink>
            <div onMouseEnter={() => openMega('shop')} onMouseLeave={scheduleClose}>
              <NavLink
                className={({ isActive }) => `nav-link ${isActive || mega === 'shop' ? 'is-active' : ''}`}
                to="/shop"
                onFocus={() => openMega('shop')}
              >
                Shop
              </NavLink>
            </div>
            <div onMouseEnter={() => openMega('collections')} onMouseLeave={scheduleClose}>
              <NavLink
                className={({ isActive }) => `nav-link ${isActive || mega === 'collections' ? 'is-active' : ''}`}
                to="/collections"
                onFocus={() => openMega('collections')}
              >
                Collections
              </NavLink>
            </div>
            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} to="/about">About</NavLink>
            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} to="/journal">Journal</NavLink>
            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} to="/contact">Contact</NavLink>
          </nav>

          <div className="header__actions">
            <button type="button" className="icon-btn" aria-label="Search" onClick={openSearch}>
              <IconSearch />
            </button>
            <Link className="icon-btn" to={user ? '/account' : '/account'} aria-label="Account">
              <IconUser />
            </Link>
            <Link className="icon-btn" to="/wishlist" aria-label={`Wishlist (${wishlist.length})`}>
              <IconHeart />
              {wishlist.length > 0 && <span className="icon-btn__count">{wishlist.length}</span>}
            </Link>
            <button type="button" className="icon-btn" aria-label={`Shopping bag (${cartCount})`} onClick={openCart}>
              <IconBag />
              {cartCount > 0 && <span className="icon-btn__count">{cartCount}</span>}
            </button>
          </div>
        </div>
        {mega && (
          <div onMouseEnter={() => clearTimeout(closeTimer.current)} onMouseLeave={scheduleClose}>
            <MegaMenu data={MEGA[mega]} onNavigate={() => setMega(null)} />
          </div>
        )}
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
