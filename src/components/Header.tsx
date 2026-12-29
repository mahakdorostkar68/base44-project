import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useActiveSection, useScrolled } from '../lib/hooks';
import { useWishlist } from '../lib/wishlist';

const sections = [
  { id: 'properties', label: 'Properties' },
  { id: 'about', label: 'About' },
  { id: 'why-invest', label: 'Why Invest' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const scrolled = useScrolled(20);
  const activeSection = useActiveSection(
    sections.map((section) => section.id),
    isHome,
  );
  const { count } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  const solid = scrolled || !isHome;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (id: string) => {
    if (id === 'properties' && pathname.startsWith('/properties')) return true;
    return isHome && activeSection === id;
  };

  const handleSectionClick = (id: string) => (event: React.MouseEvent) => {
    if (!isHome) return;
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-line/80 bg-ivory/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-white/70 via-white/25 to-transparent'
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Link to="/" aria-label="BrightNexa AI System — home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {sections.map((section) => {
              const active = isActive(section.id);
              return (
                <Link
                  key={section.id}
                  to={`/#${section.id}`}
                  onClick={handleSectionClick(section.id)}
                  className={`group relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                    active ? 'text-navy' : 'text-ink/70 hover:text-navy'
                  }`}
                >
                  {section.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/wishlist"
              aria-label={`Wishlist${count ? `, ${count} saved` : ''}`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-300 hover:bg-navy/5"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {count > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-semibold text-navy-deep">
                  {count}
                </span>
              ) : null}
            </Link>

            <Link
              to="/properties"
              className="hidden rounded-md bg-gold px-5 py-2.5 text-[12.5px] font-medium text-navy-deep transition-all duration-300 hover:bg-[#c9a659] hover:shadow-lift sm:inline-flex"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors duration-300 hover:bg-navy/5 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-navy-deep/40 backdrop-blur-sm transition-opacity duration-400 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute inset-x-0 top-0 origin-top border-b border-line bg-ivory px-6 pb-8 pt-[88px] transition-all duration-400 ${
            menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <nav className="flex flex-col divide-y divide-line/70" aria-label="Mobile">
            {sections.map((section) => (
              <Link
                key={section.id}
                to={`/#${section.id}`}
                onClick={handleSectionClick(section.id)}
                className="py-4 text-[17px] font-medium text-navy"
              >
                {section.label}
              </Link>
            ))}
            <Link to="/wishlist" className="py-4 text-[17px] font-medium text-navy">
              Wishlist {count > 0 ? <span className="text-gold">({count})</span> : null}
            </Link>
          </nav>
          <Link
            to="/properties"
            onClick={() => setMenuOpen(false)}
            className="mt-6 flex w-full items-center justify-center rounded-md bg-navy px-5 py-3.5 text-[13px] font-medium text-white"
          >
            Get Started
          </Link>
        </div>
      </div>
    </>
  );
}
