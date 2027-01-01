import type { MenuItem, PlateTone } from '../config/menu';
import { SafeImage } from './SafeImage';

interface DishMediaProps {
  dish: MenuItem;
  className?: string;
  imageClassName?: string;
}

const TONE_CLASSES: Record<PlateTone, string> = {
  emerald: 'from-[#123524] via-[#1a4932] to-[#0b2217] text-[#F7F1E3]',
  amber: 'from-[#5a3d14] via-[#3d290e] to-[#1f1608] text-[#F7F1E3]',
  terracotta: 'from-[#5e2618] via-[#401a11] to-[#210f0a] text-[#F7F1E3]',
  clay: 'from-[#2f2923] via-[#1f1b17] to-[#14110f] text-[#F7F1E3]',
  brass: 'from-[#3f3518] via-[#26200f] to-[#151209] text-[#F7F1E3]',
};

export function DishMedia({
  dish,
  className = 'w-full h-full',
  imageClassName = 'w-full h-full object-cover',
}: DishMediaProps) {
  if (dish.image) {
    return (
      <div className={className}>
        <SafeImage
          src={dish.image}
          mobileSrc={dish.mobileImage}
          alt={dish.imageAlt ?? dish.name}
          fallbackLabel={dish.name}
          loading="lazy"
          className={imageClassName}
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} relative bg-gradient-to-br ${TONE_CLASSES[dish.plateTone]} flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden`}
    >
      {/* Subtle heritage line-art brass frame */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 180"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        fill="none"
      >
        <rect x="14" y="14" width="212" height="152" rx="12" stroke="#C9A227" strokeWidth="1" />
        <circle cx="120" cy="90" r="56" stroke="#C9A227" strokeWidth="0.75" strokeDasharray="3 5" />
        <path
          d="M120 26C112 36 106 43 106 50C106 57.7 112.3 64 120 64C127.7 64 134 57.7 134 50C134 43 128 36 120 26Z"
          stroke="#C9A227"
          strokeWidth="0.9"
          opacity="0.6"
        />
      </svg>

      <div className="relative z-10 max-w-[85%] space-y-1.5">
        <p className="text-[10px] tracking-[0.18em] text-[#E3C668]/90 uppercase">
          {dish.category}
        </p>
        {dish.banglaName ? (
          <p className="font-display text-2xl sm:text-[1.7rem] text-[#F7F1E3]/95 leading-snug">
            {dish.banglaName}
          </p>
        ) : (
          <p className="font-display text-lg sm:text-xl text-[#F7F1E3]/95 leading-snug">
            {dish.name}
          </p>
        )}
        <p className="text-[11px] text-[#F7F1E3]/65 pt-0.5">{dish.servingNote}</p>
      </div>
    </div>
  );
}
