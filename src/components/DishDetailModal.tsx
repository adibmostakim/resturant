import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Leaf, Minus, Plus, UtensilsCrossed, X } from 'lucide-react';
import type { MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { SafeImage } from './SafeImage';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  quantity: number;
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const SPICE_LABELS = ['', 'Gentle warmth', 'Medium Dhaka heat', 'Bold traditional heat'];

export function DishDetailModal({
  dish,
  onClose,
  quantity,
  onAddItem,
  onUpdateQuantity,
}: DishDetailModalProps) {
  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Dish details: ${dish.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#07140d]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F7F1E3] dark:bg-[#0f2419] text-[#1A241F] dark:text-[#F5EFE0] shadow-2xl border border-[#123524]/15 dark:border-[#F5EFE0]/15"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#0b2217]/70 hover:bg-[#0b2217] text-[#F7F1E3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {dish.image ? (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#123524]">
                <SafeImage
                  src={dish.image}
                  mobileSrc={dish.mobileImage}
                  alt={dish.imageAlt ?? dish.name}
                  fallbackLabel={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="px-6 sm:px-8 pt-8 pb-5 bg-[#123524] text-[#F7F1E3] flex items-center gap-3">
                <UtensilsCrossed className="w-5 h-5 text-[#E3C668] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.14em] text-[#E3C668]">
                  {dish.category}
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs text-[#9E7D14] dark:text-[#E3C668] font-medium mb-1.5">
                  {dish.category}
                  {dish.servingNote ? ` · ${dish.servingNote}` : ''}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[#123524] dark:text-[#F5EFE0]">
                    {dish.name}
                  </h3>
                  <span className="text-xl font-semibold text-[#123524] dark:text-[#E3C668] tabular-nums whitespace-nowrap shrink-0">
                    {formatBDT(dish.price)}
                  </span>
                </div>
                {dish.banglaName && (
                  <p className="mt-1 text-sm text-[#4C5952] dark:text-[#B8B2A2]">
                    {dish.banglaName}
                  </p>
                )}
              </div>

              <p className="text-[15px] leading-relaxed text-[#35423B] dark:text-[#D5CFC0]">
                {dish.description}
              </p>

              {/* Unboxed dietary & spice metadata */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm pt-2 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12">
                {dish.isVegetarian && (
                  <span className="inline-flex items-center gap-1.5 text-[#1E603A] dark:text-[#9AD9B0] font-medium">
                    <Leaf className="w-4 h-4" aria-hidden="true" />
                    <span>Vegetarian</span>
                  </span>
                )}
                {dish.isSpicy && (
                  <span className="inline-flex items-center gap-1.5 text-[#9A3412] dark:text-[#F6B28B] font-medium">
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {SPICE_LABELS[dish.spiceLevel ?? 1]}
                    </span>
                  </span>
                )}
                {dish.isChefSpecial && (
                  <span className="text-[#9E7D14] dark:text-[#E3C668] font-medium">
                    Chef’s Special
                  </span>
                )}
                {dish.isPopular && !dish.isChefSpecial && (
                  <span className="text-[#9E7D14] dark:text-[#E3C668] font-medium">
                    Guest Favorite
                  </span>
                )}
              </div>

              <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2]">
                Spice level can be adjusted mild, medium, or traditional on request in your
                WhatsApp order note.
              </p>

              <div className="pt-4 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm font-medium text-[#4C5952] dark:text-[#C8C3B3] hover:text-[#123524] dark:hover:text-[#F5EFE0] cursor-pointer"
                >
                  Close
                </button>

                {quantity === 0 ? (
                  <button
                    type="button"
                    onClick={(e) => onAddItem(dish, e.currentTarget)}
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                    <span>Add to Order · {formatBDT(dish.price)}</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 h-11 p-1 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217]">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(dish.id, -1)}
                      aria-label={`Decrease quantity of ${dish.name}`}
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/15 dark:hover:bg-black/10 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => onAddItem(dish, e.currentTarget)}
                      aria-label={`Increase quantity of ${dish.name}`}
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/15 dark:hover:bg-black/10 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
