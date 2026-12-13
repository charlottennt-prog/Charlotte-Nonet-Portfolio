import { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-warm-beige via-dusty-pink/35 to-chrome-silver/45 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <StarburstIcon className="w-6 h-6 text-chocolate/70" />
        <span className="font-headline text-headline-sm text-chocolate">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
