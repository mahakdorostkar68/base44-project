import { useEffect, useState } from 'react';
import { Box, ChevronDown, Images, MapPin } from 'lucide-react';
import SearchBar from './SearchBar';

const railActions = [
  { icon: Box, label: '3D Tour', href: '#virtual-tours' },
  { icon: Images, label: 'Gallery', href: '#properties' },
  { icon: MapPin, label: 'Location', href: '#location-preview' },
];

export default function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOffset(Math.min(window.scrollY, 900)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToProperties = () =>
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section className="relative isolate overflow-hidden bg-ivory" aria-label="BrightNexa introduction">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/images/hero-dubai.jpg"
          alt="Dubai skyline at sunset seen from a luxury terrace"
          className="h-[112%] w-full object-cover object-[58%_center]"
          style={{ transform: `translate3d(0, ${offset * 0.08}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-white/45" />
      </div>

      <div className="shell relative flex min-h-[720px] flex-col justify-center pb-16 pt-32 sm:pt-36 lg:min-h-[86vh] lg:pb-24 lg:pt-40">
        <div className="max-w-[560px]">
          <div className="flex items-center gap-3">
            <span className="h-[3px] w-5 bg-gold" />
            <span className="eyebrow text-navy/65">Premium Real Estate Properties</span>
          </div>

          <h1 className="mt-6 text-[clamp(38px,5.4vw,68px)] font-medium leading-[1.02] tracking-[-0.035em] text-navy-deep">
            Smart Investments.
            <br />
            Lasting Value.
          </h1>

          <p className="mt-6 max-w-[430px] text-[14.5px] leading-[1.75] text-ink/75">
            Explore handpicked properties in Dubai and beyond. With AI-powered insights and
            immersive 3D virtual tours, discover the perfect investment for your future.
          </p>
        </div>

        <div className="mt-10 max-w-[720px]">
          <SearchBar />
        </div>
      </div>

      {/* vertical action rail */}
      <div className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex">
        {railActions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            className="pointer-events-auto group relative grid h-11 w-11 place-items-center rounded-lg border border-white/25 bg-navy-deep/70 text-white backdrop-blur-md transition-all duration-300 hover:bg-navy-deep"
          >
            <action.icon className="h-[18px] w-[18px]" strokeWidth={1.4} />
            <span className="pointer-events-none absolute right-[calc(100%+10px)] whitespace-nowrap rounded-md bg-navy-deep px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {action.label}
            </span>
          </a>
        ))}
        <span
          className="mt-2 text-[9.5px] uppercase text-navy/60"
          style={{ writingMode: 'vertical-rl', letterSpacing: '0.22em' }}
        >
          Details to explore
        </span>
      </div>

      <button
        type="button"
        onClick={scrollToProperties}
        aria-label="Scroll to featured properties"
        className="absolute bottom-6 left-1/2 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-navy/15 bg-white/70 text-navy backdrop-blur-md transition-all duration-300 hover:border-navy/30 hover:bg-white"
      >
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.6} />
      </button>
    </section>
  );
}
