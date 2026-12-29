import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type SelectOption = { value: string; label: string };

type SelectProps = {
  label?: string;
  value: string;
  placeholder?: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  icon?: LucideIcon;
  align?: 'left' | 'right';
  className?: string;
  compact?: boolean;
};

/**
 * Accessible custom dropdown used by the hero search bar and the listing filters.
 */
export default function Select({
  label,
  value,
  placeholder = 'Select',
  options,
  onChange,
  icon: Icon,
  align = 'left',
  className = '',
  compact = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center gap-3 rounded-[10px] text-left transition-colors duration-200 hover:bg-ivory/70 ${
          compact ? 'px-3 py-2' : 'px-4 py-3.5'
        }`}
      >
        {Icon ? <Icon className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} /> : null}
        <span className="min-w-0 flex-1">
          {label ? (
            <span className="block text-[9.5px] font-medium uppercase text-muted" style={{ letterSpacing: '0.16em' }}>
              {label}
            </span>
          ) : null}
          <span
            className={`block truncate text-[13px] font-medium ${label ? 'mt-1' : ''} ${
              selected ? 'text-navy' : 'text-muted'
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className={`absolute top-[calc(100%+8px)] z-50 w-full min-w-[210px] origin-top overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-float animate-scale-in ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <button
                key={option.value || 'all'}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition-colors duration-150 ${
                  active ? 'bg-ivory text-navy' : 'text-ink/80 hover:bg-ivory hover:text-navy'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {active ? <Check className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
