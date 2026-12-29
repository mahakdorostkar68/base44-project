const rooms = [
  { label: 'Living', x: 20, y: 20, w: 178, h: 130 },
  { label: 'Kitchen', x: 198, y: 20, w: 202, h: 78 },
  { label: 'Bedroom 01', x: 198, y: 98, w: 202, h: 108 },
  { label: 'Bedroom 02', x: 20, y: 150, w: 122, h: 130 },
  { label: 'Bath', x: 142, y: 150, w: 88, h: 130 },
  { label: 'Balcony', x: 230, y: 206, w: 170, h: 74 },
];

/**
 * Illustrative two-bedroom plan drawn as vector geometry (no external assets).
 */
export default function FloorPlan({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-ivory ${className}`}>
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Illustrative two bedroom floor plan">
        <rect width="420" height="300" fill="#F8F8F5" />
        {rooms.map((room) => (
          <g key={room.label}>
            <rect
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              fill={room.label === 'Balcony' ? '#EEF1EA' : '#FFFFFF'}
              stroke="#10263B"
              strokeOpacity="0.22"
              strokeWidth="1.4"
            />
            <text
              x={room.x + room.w / 2}
              y={room.y + room.h / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#78818A"
              fontSize="8.5"
              letterSpacing="1.6"
              style={{ textTransform: 'uppercase' }}
            >
              {room.label.toUpperCase()}
            </text>
          </g>
        ))}
        <path d="M20 280h190" stroke="#10263B" strokeOpacity="0.25" strokeWidth="1" />
        <path d="M20 276v8M210 276v8" stroke="#10263B" strokeOpacity="0.25" strokeWidth="1" />
        <text x="115" y="294" textAnchor="middle" fill="#78818A" fontSize="8" letterSpacing="1.2">
          12.4 M
        </text>
        <path d="M400 20v150" stroke="#10263B" strokeOpacity="0.25" strokeWidth="1" />
        <path d="M396 20h8M396 170h8" stroke="#10263B" strokeOpacity="0.25" strokeWidth="1" />
        <text
          x="410"
          y="95"
          textAnchor="middle"
          fill="#78818A"
          fontSize="8"
          letterSpacing="1.2"
          transform="rotate(90 410 95)"
        >
          8.6 M
        </text>
      </svg>
    </div>
  );
}
