interface StarburstIconProps {
  className?: string;
  variant?: 'four-point' | 'eight-point';
}

export function StarburstIcon({
  className = 'w-5 h-5 text-chocolate',
  variant = 'four-point',
}: StarburstIconProps) {
  if (variant === 'eight-point') {
    return (
      <svg className={className} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
        <path d="M100 0L116 68L178 24L134 86L200 100L134 114L178 176L116 132L100 200L84 132L22 176L66 114L0 100L66 86L22 24L84 68L100 0Z" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5L16 0Z" />
    </svg>
  );
}
