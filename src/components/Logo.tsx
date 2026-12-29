type LogoProps = {
  tone?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
};

/**
 * BN monogram + BRIGHTNEXA / AI SYSTEM wordmark.
 */
export default function Logo({ tone = 'dark', compact = false, className = '' }: LogoProps) {
  const ink = tone === 'light' ? 'text-white' : 'text-navy';
  const sub = tone === 'light' ? 'text-white/60' : 'text-muted';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 54 42"
        aria-hidden="true"
        className={`shrink-0 ${compact ? 'h-8 w-10' : 'h-10 w-[52px]'} ${ink}`}
        fill="none"
      >
        <path
          d="M6 6v30M6 6h9.5a7.5 7.5 0 0 1 0 15H6M6 21h10a7.5 7.5 0 0 1 0 15H6"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="square"
        />
        <path d="M28 36V6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="square" />
        <path d="M28 6l17 30" stroke="#D6B46A" strokeWidth="2.3" strokeLinecap="square" />
        <path d="M45 36V6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="square" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold uppercase ${ink}`}
          style={{ letterSpacing: '0.2em' }}
        >
          Brightnexa
        </span>
        <span
          className={`mt-[5px] text-[8px] font-medium uppercase ${sub}`}
          style={{ letterSpacing: '0.42em' }}
        >
          AI System
        </span>
      </span>
    </span>
  );
}
