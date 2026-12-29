import { useState } from 'react';
import { LocateFixed, Minus, Plus } from 'lucide-react';

type MapPreviewProps = {
  pin: { x: number; y: number };
  label?: string;
  controls?: boolean;
  className?: string;
};

/**
 * Stylised, lightweight Dubai map preview (no third-party tiles or keys).
 */
export default function MapPreview({ pin, label = 'Dubai, UAE', controls = false, className = '' }: MapPreviewProps) {
  const [zoom, setZoom] = useState(1);

  const clamp = (value: number) => Math.min(1.8, Math.max(1, Number(value.toFixed(2))));

  return (
    <div className={`relative overflow-hidden rounded-lg bg-[#EDEEE9] ${className}`}>
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `scale(${zoom})` }}
        aria-hidden="true"
      >
        <rect width="400" height="260" fill="#EDEEE9" />
        <path d="M0 196c48-10 78 16 112 44 12 10 22 16 34 20H0Z" fill="#D8E3E6" />
        <path d="M296 0c18 52 54 82 104 94V0Z" fill="#D8E3E6" />
        <g fill="#E1E6D9">
          <rect x="42" y="46" width="58" height="34" rx="6" />
          <rect x="212" y="150" width="66" height="40" rx="6" />
          <rect x="128" y="96" width="40" height="26" rx="5" />
        </g>
        <g fill="#E5E6E1">
          <rect x="150" y="24" width="34" height="44" rx="3" />
          <rect x="196" y="30" width="26" height="32" rx="3" />
          <rect x="286" y="128" width="42" height="30" rx="3" />
          <rect x="86" y="150" width="40" height="26" rx="3" />
          <rect x="240" y="60" width="30" height="40" rx="3" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M-10 118c70 4 118 22 176 40s104 18 150 12" />
          <path d="M132 -10c4 60 24 104 52 146s40 84 44 130" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M-10 62c64 2 108 18 152 36s96 22 148 18" />
          <path d="M-10 208c66-10 116-6 168 10s104 22 152 16" />
          <path d="M56 -10c2 54 12 96 30 138s22 82 24 138" />
          <path d="M236 -10c2 48 14 88 30 128s18 76 20 138" />
          <path d="M318 -10c0 56 8 102 22 146s14 78 16 130" />
        </g>
        <g stroke="#E0E1DC" strokeWidth="1.2">
          <path d="M0 90h400M0 160h400M0 220h400M100 0v260M180 0v260M280 0v260" />
        </g>
      </svg>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
      >
        <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25" />
        <span className="relative grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-gold shadow-md">
          <span className="h-1.5 w-1.5 rounded-full bg-navy-deep" />
        </span>
      </div>

      <span className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.12em] text-navy">
        {label}
      </span>

      {controls ? (
        <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded-md border border-line bg-white/95 shadow-sm">
          <button
            type="button"
            onClick={() => setZoom((value) => clamp(value + 0.2))}
            aria-label="Zoom in on map"
            className="grid h-7 w-7 place-items-center text-navy transition-colors hover:bg-ivory"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
          <span className="h-px w-full bg-line" />
          <button
            type="button"
            onClick={() => setZoom((value) => clamp(value - 0.2))}
            aria-label="Zoom out of map"
            className="grid h-7 w-7 place-items-center text-navy transition-colors hover:bg-ivory"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
          <span className="h-px w-full bg-line" />
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset map zoom"
            className="grid h-7 w-7 place-items-center text-navy transition-colors hover:bg-ivory"
          >
            <LocateFixed className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
