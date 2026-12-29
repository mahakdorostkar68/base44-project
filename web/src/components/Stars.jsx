import { IconStar } from './Icons';

export default function Stars({ value = 5, count, showCount = false, className = '' }) {
  const rounded = Math.round(Number(value) || 0);
  return (
    <span className={`pcard__rating ${className}`.trim()}>
      <span className="stars" aria-label={`${Number(value).toFixed(1)} out of 5 stars`} role="img">
        {[1, 2, 3, 4, 5].map((n) => (
          <IconStar key={n} filled={n <= rounded} className={n <= rounded ? 'on' : 'off'} />
        ))}
      </span>
      {showCount && count !== undefined && <span className="rating-count">({count})</span>}
    </span>
  );
}
