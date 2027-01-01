import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Flame, Leaf, Minus, Plus, X } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { DishMedia } from './DishMedia';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  quantity: number;
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onAddCombo: (items: { dish: MenuItem; quantity: number }[], sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSelectDish: (dish: MenuItem) => void;
}

const HEAT_LABELS = ['No chili heat', 'Gentle warmth', 'Mild-medium heat', 'Medium heat', 'Bold Dhaka heat', 'Fiery heat'];

export function DishDetailModal({
  dish,
  onClose,
  quantity,
  onAddItem,
  onAddCombo,
  onUpdateQuantity,
  onSelectDish,
}: DishDetailModalProps) {
  const [comboAdded, setComboAdded] = useState(false);

  useEffect(() => {
    setComboAdded(false);
  }, [dish?.id]);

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

  const comboDishes = useMemo(() => {
    if (!dish) return [];
    const lookup = new Map(MENU_ITEMS.map((m) => [m.id, m]));
    return dish.bestCombo
      .map((id) => lookup.get(id))
      .filter((m): m is MenuItem => Boolean(m))
      .filter((m) => m.id !== dish.id)
      .slice(0, 3);
  }, [dish]);

  const comboTotal = useMemo(() => {
    if (!dish) return 0;
    return dish.price + comboDishes.reduce((sum, item) => sum + item.price, 0);
  }, [dish, comboDishes]);

  const handleAddCombo = (el: HTMLElement | null) => {
    if (!dish) return;
    const bundle = [{ dish, quantity: 1 }, ...comboDishes.map((d) => ({ dish: d, quantity: 1 }))];
    onAddCombo(bundle, el);
    setComboAdded(true);
    window.setTimeout(() => setComboAdded(false), 1800);
  };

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
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#07140d]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          {/* Bottom sheet on phones, centered modal on tablet/desktop */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-2xl max-h-[92svh] sm:max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#F7F1E3] dark:bg-[#0f2419] text-[#1A241F] dark:text-[#F5EFE0] shadow-2xl border border-[#123524]/15 dark:border-[#F5EFE0]/15 overflow-hidden"
          >
            {/* Mobile bottom-sheet handle bar */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[#F7F1E3] dark:bg-[#0f2419] shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#123524]/25 dark:bg-[#F5EFE0]/25" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#0b2217]/75 hover:bg-[#0b2217] text-[#F7F1E3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="overflow-y-auto flex-1">
              {/* Shared layoutId photo expands straight from the clicked menu card */}
              <motion.div
                layoutId={`dish-media-${dish.id}`}
                className="w-full aspect-[16/10] bg-[#123524] overflow-hidden"
              >
                <DishMedia dish={dish} className="w-full h-full" />
              </motion.div>

              <div className="p-5 sm:p-8 space-y-6">
                {/* Header block */}
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#9E7D14] dark:text-[#E3C668] mb-1.5">
                    <span>{dish.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Serving: {dish.servingNote}</span>
                    {dish.isVegetarian && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#1E603A] dark:text-[#9AD9B0]">
                          <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                          Vegetarian
                        </span>
                      </>
                    )}
                    {dish.isSpicy && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#9A3412] dark:text-[#F6B28B]">
                          <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                          Spicy
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[#123524] dark:text-[#F5EFE0]">
                      {dish.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-semibold text-[#123524] dark:text-[#E3C668] tabular-nums whitespace-nowrap shrink-0">
                      {formatBDT(dish.price)}
                    </span>
                  </div>
                  {dish.banglaName && (
                    <p className="mt-1 text-sm text-[#4C5952] dark:text-[#B8B2A2]">
                      {dish.banglaName}
                    </p>
                  )}
                </div>

                {/* The story */}
                <div className="pt-5 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12">
                  <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7D14] dark:text-[#E3C668] mb-2">
                    The story
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#35423B] dark:text-[#D5CFC0]">
                    {dish.story}
                  </p>
                </div>

                {/* Why choose it */}
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7D14] dark:text-[#E3C668] mb-2">
                    Why choose it
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#35423B] dark:text-[#D5CFC0]">
                    {dish.whyChoose}
                  </p>
                </div>

                {/* Taste & Spice Meter */}
                <div className="pt-5 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12">
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7D14] dark:text-[#E3C668]">
                      Taste &amp; spice profile
                    </h4>
                    <span className="text-xs text-[#4C5952] dark:text-[#C8C3B3]">
                      {HEAT_LABELS[dish.tasteProfile.heat]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <TasteMeter label="Richness" level={dish.tasteProfile.richness} />
                    <TasteMeter label="Aroma" level={dish.tasteProfile.aroma} />
                    <TasteMeter label="Tang" level={dish.tasteProfile.tang} />
                    <TasteMeter label="Heat" level={dish.tasteProfile.heat} accent="heat" />
                  </div>
                </div>

                {/* Best combo with 2-3 matching dishes */}
                {comboDishes.length > 0 && (
                  <div className="pt-5 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7D14] dark:text-[#E3C668]">
                        Best combo ({comboDishes.length + 1} dishes)
                      </h4>
                      <span className="text-sm font-semibold text-[#123524] dark:text-[#F5EFE0] tabular-nums">
                        Combo total: {formatBDT(comboTotal)}
                      </span>
                    </div>

                    <ul className="divide-y divide-[#123524]/10 dark:divide-[#F5EFE0]/10 border-y border-[#123524]/10 dark:border-[#F5EFE0]/10 text-sm">
                      <li className="py-2.5 flex items-center justify-between gap-3">
                        <span className="font-medium text-[#123524] dark:text-[#F5EFE0]">
                          {dish.name} <span className="text-xs opacity-60">(this dish)</span>
                        </span>
                        <span className="tabular-nums text-[#4C5952] dark:text-[#E3C668]">
                          {formatBDT(dish.price)}
                        </span>
                      </li>
                      {comboDishes.map((pair) => (
                        <li key={pair.id} className="py-2.5 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectDish(pair)}
                            className="text-left text-[#35423B] dark:text-[#D5CFC0] hover:text-[#9E7D14] dark:hover:text-[#E3C668] hover:underline cursor-pointer"
                          >
                            {pair.name}
                          </button>
                          <span className="tabular-nums text-[#4C5952] dark:text-[#E3C668] shrink-0">
                            {formatBDT(pair.price)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => handleAddCombo(e.currentTarget)}
                      className="w-full h-11 rounded-full border border-[#123524] dark:border-[#C9A227] text-[#123524] dark:text-[#E3C668] hover:bg-[#123524] hover:text-[#F7F1E3] dark:hover:bg-[#C9A227] dark:hover:text-[#0b2217] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {comboAdded ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Combo added to order</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Add combo · {formatBDT(comboTotal)}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky bottom action bar */}
            <div className="px-5 sm:px-8 py-4 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 bg-[#EFE7D4]/90 dark:bg-[#0b1b13] flex items-center justify-between gap-4 shrink-0">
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
                  <span>Add dish · {formatBDT(dish.price)}</span>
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface TasteMeterProps {
  label: string;
  level: number; // 0..5
  accent?: 'default' | 'heat';
}

function TasteMeter({ label, level, accent = 'default' }: TasteMeterProps) {
  const filledClass =
    accent === 'heat'
      ? 'bg-[#9A3412] dark:bg-[#E07A4B]'
      : 'bg-[#123524] dark:bg-[#C9A227]';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#1A241F] dark:text-[#F5EFE0]">{label}</span>
        <span className="text-[#4C5952] dark:text-[#B8B2A2] tabular-nums">{level}/5</span>
      </div>
      <div
        className="grid grid-cols-5 gap-1"
        role="img"
        aria-label={`${label}: ${level} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`h-1.5 rounded-full ${
              step <= level ? filledClass : 'bg-[#123524]/15 dark:bg-[#F5EFE0]/15'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
