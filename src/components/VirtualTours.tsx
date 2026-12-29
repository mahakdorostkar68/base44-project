import { useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Layers,
  MapPin,
  MapPinned,
  Maximize,
  Rotate3d,
  RotateCw,
  X,
} from 'lucide-react';
import MapPreview from './MapPreview';
import Reveal from './Reveal';
import { properties } from '../data/properties';
import { areaLabel, bathroomLabel, bedroomLabel, formatAED } from '../lib/format';

export const tourRooms = [
  { key: 'living', label: 'Living Room', image: '/images/living-01.jpg' },
  { key: 'kitchen', label: 'Kitchen', image: '/images/kitchen.jpg' },
  { key: 'bedroom', label: 'Bedroom', image: '/images/bedroom.jpg' },
  { key: 'bathroom', label: 'Bathroom', image: '/images/bathroom.jpg' },
];

const tourFeatures = [
  { icon: Rotate3d, title: '360° Virtual Walkthrough' },
  { icon: Layers, title: 'Interactive Floor Plans' },
  { icon: Images, title: 'High-Quality Photos & Videos' },
  { icon: MapPinned, title: 'Location & Neighborhood Insights' },
];

type TourOverlayProps = {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export function TourOverlay({ index, onChange, onClose }: TourOverlayProps) {
  const room = tourRooms[index];

  const step = useCallback(
    (direction: number) => {
      onChange((index + direction + tourRooms.length) % tourRooms.length);
    },
    [index, onChange],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, step]);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-navy-deep/97 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${room.label} — immersive property tour`}
    >
      <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
        <div className="flex items-center gap-3">
          <RotateCw className="h-4 w-4 text-gold" strokeWidth={1.5} />
          <p className="text-[12px] uppercase tracking-[0.18em] text-white/80">Immersive Tour</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tour"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-8">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous room"
          className="absolute left-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-navy-deep/60 text-white transition-colors hover:bg-white/15 sm:left-6"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
        </button>
        <img
          key={room.key}
          src={room.image}
          alt={`${room.label} of the Dubai Marina residence`}
          className="max-h-full w-auto max-w-full rounded-lg object-contain animate-fade-in"
        />
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next room"
          className="absolute right-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-navy-deep/60 text-white transition-colors hover:bg-white/15 sm:right-6"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <div className="px-5 pb-6 pt-4 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{room.label}</p>
            <p className="mt-1 text-[12px] text-white/60">
              {index + 1} of {tourRooms.length} · Marina Gate, Dubai Marina
            </p>
          </div>
          <p className="hidden max-w-[320px] text-right text-[11px] leading-relaxed text-white/45 sm:block">
            Room-by-room preview. Full 360° panoramas are available on request.
          </p>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto rail-scroll">
          {tourRooms.map((item, itemIndex) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(itemIndex)}
              className={`shrink-0 overflow-hidden rounded-md border-2 transition-all duration-300 ${
                itemIndex === index ? 'border-gold' : 'border-transparent opacity-55 hover:opacity-90'
              }`}
            >
              <img src={item.image} alt="" className="h-12 w-20 object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

type VirtualToursProps = {
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onOpenTour: () => void;
};

export default function VirtualTours({ activeIndex, onIndexChange, onOpenTour }: VirtualToursProps) {
  const property = properties[0];
  const room = tourRooms[activeIndex];
  const step = (direction: number) =>
    onIndexChange((activeIndex + direction + tourRooms.length) % tourRooms.length);

  return (
    <section id="virtual-tours" className="scroll-mt-24 bg-ivory py-16 sm:py-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)_290px] lg:items-center lg:gap-8">
          {/* narrative */}
          <Reveal>
            <p className="text-[12px] text-muted">Explore in</p>
            <h2 className="mt-1 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-navy sm:text-[34px]">
              3D Virtual
              <br />
              Tours
            </h2>
            <p className="mt-4 text-[13px] leading-[1.8] text-ink/70">
              Step inside your future property with immersive 3D tours. Walk through every room,
              explore the layout and experience the space from your screen.
            </p>

            <ul className="mt-7 space-y-4">
              {tourFeatures.map((feature) => (
                <li key={feature.title} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line bg-white text-navy">
                    <feature.icon className="h-4 w-4" strokeWidth={1.4} />
                  </span>
                  <span className="text-[12.5px] font-medium text-navy">{feature.title}</span>
                </li>
              ))}
            </ul>

            <button type="button" onClick={onOpenTour} className="btn-gold mt-7">
              Start 3D Tour
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          </Reveal>

          {/* viewer */}
          <Reveal delay={80}>
            <div className="group relative overflow-hidden rounded-xl border border-line bg-navy-deep shadow-card">
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  key={room.key}
                  src={room.image}
                  alt={`${room.label} — luxury Dubai Marina apartment interior`}
                  className="h-full w-full object-cover animate-fade-in"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/55 via-transparent to-navy-deep/10" />

                <button
                  type="button"
                  onClick={onOpenTour}
                  aria-label="Open fullscreen 3D tour"
                  className="absolute left-1/2 top-1/2 grid h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-navy-deep/25 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-navy-deep/45"
                >
                  <span className="flex flex-col items-center gap-0.5">
                    <RotateCw className="h-4 w-4" strokeWidth={1.5} />
                    <span className="text-[13px] font-medium tracking-tight">360°</span>
                  </span>
                </button>

                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous room"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                  <span className="rounded bg-navy-deep/55 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">
                    {room.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next room"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onOpenTour}
                  aria-label="View tour fullscreen"
                  className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>

              <div className="flex items-stretch gap-2 bg-white p-2.5">
                {tourRooms.map((item, itemIndex) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onIndexChange(itemIndex)}
                    aria-pressed={itemIndex === activeIndex}
                    className={`group/thumb flex-1 overflow-hidden rounded-md border text-left transition-all duration-300 ${
                      itemIndex === activeIndex
                        ? 'border-gold bg-ivory'
                        : 'border-line/70 hover:border-navy/20'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt=""
                      className={`h-9 w-full object-cover transition-opacity duration-300 ${
                        itemIndex === activeIndex ? 'opacity-100' : 'opacity-70 group-hover/thumb:opacity-100'
                      }`}
                    />
                    <span
                      className={`block truncate px-1.5 py-1 text-[9.5px] font-medium ${
                        itemIndex === activeIndex ? 'text-navy' : 'text-muted'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2.5 text-[10.5px] text-muted">
              Room-by-room preview · full 360° panoramas available on request.
            </p>
          </Reveal>

          {/* location card */}
          <Reveal delay={160} className="w-full">
            <div id="location-preview" className="scroll-mt-28 rounded-card border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-navy">
                  <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} />
                  {property.location}
                </p>
                <span className="rounded-[4px] bg-ivory px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {property.status}
                </span>
              </div>

              <div className="mt-3 overflow-hidden rounded-lg">
                <img
                  src={property.image}
                  alt={`${property.title}, ${property.location}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="mt-3 text-[15px] font-semibold tracking-[-0.01em] text-navy-deep">
                {formatAED(property.price)}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
                <span className="flex items-center gap-1">
                  <BedDouble className="h-3 w-3" strokeWidth={1.5} />
                  {bedroomLabel(property.bedrooms)}
                </span>
                <span className="flex items-center gap-1">
                  <Bath className="h-3 w-3" strokeWidth={1.5} />
                  {bathroomLabel(property.bathrooms)}
                </span>
                <span className="flex items-center gap-1">
                  <Maximize className="h-3 w-3" strokeWidth={1.5} />
                  {areaLabel(property.areaSqft)}
                </span>
              </div>

              <MapPreview pin={property.pin} className="mt-3 h-[122px]" />

              <Link
                to={`/properties/${property.slug}`}
                className="mt-3 flex w-full items-center justify-between rounded-md border border-line px-3.5 py-2.5 text-[12px] font-medium text-navy transition-colors duration-300 hover:border-navy/25 hover:bg-ivory"
              >
                View Location
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
