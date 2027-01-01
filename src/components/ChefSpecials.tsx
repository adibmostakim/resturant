import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

interface ChefSpecialsProps {
  onAddItem: (dish: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  getItemQuantity: (id: string) => number;
}

export function ChefSpecials({
  onAddItem,
  onUpdateQuantity,
  getItemQuantity,
}: ChefSpecialsProps) {
  const specials = MENU_ITEMS.filter((item) => item.isChefSpecial);

  return (
    <section
      id="specials"
      className="py-20 sm:py-28 lg:py-32 bg-[#123524] text-[#F7F1E3] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            kicker="Chef's Specials"
            title="Signature plates from our kitchen."
            description="Four dishes our regulars ask for first — slow-marinated overnight, cooked over real charcoal, or poached in freshly ground mustard."
            light
          />
          <a
            href="#menu"
            className="text-sm font-medium text-[#E3C668] hover:text-[#F7F1E3] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            View all 28 dishes →
          </a>
        </div>

        {/* Asymmetric 2x2 editorial showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {specials.map((dish, index) => {
            const qty = getItemQuantity(dish.id);
            return (
              <motion.article
                key={dish.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col bg-[#0f2c1e] rounded-2xl overflow-hidden border border-[#F7F1E3]/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/25"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0b2217]">
                  <SafeImage
                    src={dish.image ?? ''}
                    alt={dish.imageAlt ?? dish.name}
                    fallbackLabel={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#E3C668]/90 mb-2">
                    <span>{dish.category}</span>
                    {dish.servingNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{dish.servingNote}</span>
                      </>
                    )}
                    {dish.isSpicy && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Spicy</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F7F1E3] leading-snug">
                      {dish.name}
                    </h3>
                    <span className="font-sans text-base sm:text-lg font-semibold text-[#E3C668] tabular-nums whitespace-nowrap shrink-0">
                      {formatBDT(dish.price)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#F7F1E3]/75 flex-1">
                    {dish.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#F7F1E3]/12 flex items-center justify-between gap-4">
                    {dish.banglaName ? (
                      <span className="text-sm text-[#F7F1E3]/60">{dish.banglaName}</span>
                    ) : (
                      <span className="text-xs text-[#F7F1E3]/55">Prepared to order</span>
                    )}

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddItem(dish)}
                        className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#C9A227] text-[#0b2217] text-sm font-medium hover:bg-[#d8b339] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                        <span>Add to Order</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 h-10 p-1 rounded-full bg-[#C9A227] text-[#0b2217]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(dish.id, -1)}
                          aria-label={`Decrease quantity of ${dish.name}`}
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(dish.id, 1)}
                          aria-label={`Increase quantity of ${dish.name}`}
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
