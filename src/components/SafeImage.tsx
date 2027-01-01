import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  mobileSrc,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackLabel,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#123524] via-[#1a4731] to-[#0b2217] text-[#F7F1E3]/85 p-6 text-center"
      >
        <UtensilsCrossed className="w-7 h-7 text-[#C9A227]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-sm tracking-wide">
          {fallbackLabel ?? 'Spice Garden Kitchen'}
        </span>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {mobileSrc && <source media="(max-width: 640px)" srcSet={mobileSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
