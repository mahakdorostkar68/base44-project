import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Percent, Sparkles, TrendingUp, Building2, X, Play, RotateCw } from 'lucide-react';
import Reveal from './Reveal';

const benefits = [
  {
    icon: TrendingUp,
    title: 'High Rental Yields',
    copy: 'Attractive returns compared to global markets.',
  },
  {
    icon: Percent,
    title: 'Tax Benefits',
    copy: 'No property tax. No rental tax. More value, more growth.',
  },
  {
    icon: Sparkles,
    title: 'World-Class Lifestyle',
    copy: 'Luxury, security and modern infrastructure.',
  },
  {
    icon: Building2,
    title: 'Growing Market',
    copy: 'Dubai’s real estate market continues to attract strong demand and growth.',
  },
];

type WhyInvestProps = {
  onWatchVideo: () => void;
};

export default function WhyInvest({ onWatchVideo }: WhyInvestProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="why-invest" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_1fr] lg:items-center lg:gap-12">
          <div>
            <Reveal>
              <h2 className="text-[26px] font-medium leading-tight tracking-[-0.025em] text-navy sm:text-[30px]">
                Why Invest in UAE Real Estate?
              </h2>
              <p className="mt-2 text-[13px] text-muted">
                A global hub for innovation, luxury and high returns.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-y-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
              {benefits.map((benefit, index) => (
                <Reveal
                  key={benefit.title}
                  delay={index * 70}
                  className={`lg:px-4 ${index === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-line'} ${
                    index === 0 ? 'lg:border-l-0' : ''
                  }`}
                >
                  <benefit.icon className="h-5 w-5 text-navy" strokeWidth={1.3} />
                  <h3 className="mt-4 text-[13px] font-medium text-navy">{benefit.title}</h3>
                  <p className="mt-2 text-[12px] leading-[1.7] text-muted">{benefit.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="group relative overflow-hidden rounded-xl border border-line bg-navy-deep">
              <img
                src="/images/burj-khalifa.jpg"
                alt="Dubai skyline at dusk"
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className={`aspect-[16/11] w-full object-cover transition-all duration-[1200ms] ${
                  loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/35 to-navy-deep/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-[19px] font-medium leading-[1.25] tracking-[-0.02em] text-white sm:text-[22px]">
                  More Than a Property,
                  <br />
                  It&rsquo;s a Future.
                </p>
                <button
                  type="button"
                  onClick={onWatchVideo}
                  className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pl-1.5 pr-4 text-[12px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-navy-deep">
                    <Play className="h-3 w-3 fill-navy-deep" strokeWidth={0} />
                  </span>
                  Watch Video
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type VideoModalProps = {
  open: boolean;
  onClose: () => void;
};

export function VideoModal({ open, onClose }: VideoModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-navy-deep/85 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Dubai investment film"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[880px] overflow-hidden rounded-xl border border-white/15 bg-navy-deep shadow-lift animate-scale-in"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-navy-deep/60 text-white transition-colors hover:bg-white/15"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src="/images/dubai-skyline-dusk.jpg"
            alt="Dubai skyline at blue hour"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
            <p className="eyebrow text-gold">BrightNexa · Dubai</p>
            <p className="mt-3 max-w-[420px] text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[30px]">
              More Than a Property, It&rsquo;s a Future.
            </p>
            <p className="mt-3 max-w-[430px] text-[12.5px] leading-relaxed text-white/65">
              A short visual study of the city we invest in — the skyline, the light and the
              architecture that holds its value. The full film is screened on request.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/45">
            <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
            Visual presentation · film on request
          </p>
          <Link
            to="/properties"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gold transition-opacity hover:opacity-80"
          >
            Browse the portfolio
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </div>
  );
}
