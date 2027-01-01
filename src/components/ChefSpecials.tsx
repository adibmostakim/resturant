import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

interface ChefSpecialsProps {
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  getItemQuantity: (id: string) => number;
  onInspectDish: (dish: MenuItem) => void;
}

export function ChefSpecials({
  onAddItem,
  onUpdateQuantity,
  getItemQuantity,
  onInspectDish,
}: ChefSpecialsProps) {
  const specials = MENU_ITEMS.filter((item) => item.isChefSpecial);
  const [featured, ...secondary] = specials;

  return (
    <section
      id="specials"
      className="py-24 sm:py-32 lg:py-36 bg-[#123524] text-[#F7F1E3] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 sm:mb-20">
          <SectionHeading
            kicker="Chef's Specials"
            title="Signature plates from our kitchen."
            description="Four signature dishes led by our weekend Old Dhaka Kacchi handi — slow-marinated overnight, seared over charcoal, or poached in freshly ground mustard."
            light
          />
          <a
            href="#menu"
            className="text-sm font-medium text-[#E3C668] hover:text-[#F7F1E3] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            View full menu →
          </a>
        </div>

        {/* Distinct layout: 1 full-width horizontal flagship split + 3-column row beneath */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#0e2a1c] border border-[#F7F1E3]/12 mb-10 lg:mb-12"
          >
            <button
              type="button"
              onClick={() => onInspectDish(featured)}
              className="lg:col-span-7 aspect-[4/3] lg:aspect-auto w-full overflow-hidden bg-[#0b2217] cursor-pointer group text-left"
              aria-label={`View details for ${featured.name}`}
            >
              <SafeImage
                src={featured.image ?? ''}
                mobileSrc={featured.mobileImage}
                alt={featured.imageAlt ?? featured.name}
                fallbackLabel={featured.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>

            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#E3C668] mb-3">
                  House Flagship · {featured.servingNote}
                </p>
                <button
                  type="button"
                  onClick={() => onInspectDish(featured)}
                  className="text-left cursor-pointer group"
                >
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight text-[#F7F1E3] group-hover:text-[#E3C668] transition-colors">
                    {featured.name}
                  </h3>
                </button>
                {featured.banglaName && (
                  <p className="mt-1.5 text-sm text-[#F7F1E3]/60">{featured.banglaName}</p>
                )}
                <p className="mt-5 text-[15px] leading-relaxed text-[#F7F1E3]/80">
                  {featured.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#F7F1E3]/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xl sm:text-2xl font-semibold text-[#E3C668] tabular-nums">
                  {formatBDT(featured.price)}
                </span>

                <SpecialActionButton
                  dish={featured}
                  qty={getItemQuantity(featured.id)}
                  onAddItem={onAddItem}
                  onUpdateQuantity={onUpdateQuantity}
                />
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary 3-column signature dishes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {secondary.map((dish, index) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col bg-[#0e2a1c] rounded-2xl overflow-hidden border border-[#F7F1E3]/10"
            >
              <button
                type="button"
                onClick={() => onInspectDish(dish)}
                aria-label={`View details for ${dish.name}`}
                className="aspect-[4/3] w-full overflow-hidden bg-[#0b2217] cursor-pointer block"
              >
                <SafeImage
                  src={dish.image ?? ''}
                  mobileSrc={dish.mobileImage}
                  alt={dish.imageAlt ?? dish.name}
                  fallbackLabel={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#E3C668]/90 mb-2">
                  {dish.category}
                  {dish.servingNote ? ` · ${dish.servingNote}` : ''}
                </p>

                <button
                  type="button"
                  onClick={() => onInspectDish(dish)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="font-display text-xl font-semibold text-[#F7F1E3] leading-snug group-hover:text-[#E3C668] transition-colors">
                    {dish.name}
                  </h3>
                </button>

                <p className="mt-2.5 text-sm leading-relaxed text-[#F7F1E3]/75 flex-1">
                  {dish.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F7F1E3]/12 flex items-center justify-between gap-3">
                  <span className="text-base font-semibold text-[#E3C668] tabular-nums">
                    {formatBDT(dish.price)}
                  </span>

                  <SpecialActionButton
                    dish={dish}
                    qty={getItemQuantity(dish.id)}
                    onAddItem={onAddItem}
                    onUpdateQuantity={onUpdateQuantity}
                    compact
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SpecialActionButtonProps {
  dish: MenuItem;
  qty: number;
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  compact?: boolean;
}

function SpecialActionButton({
  dish,
  qty,
  onAddItem,
  onUpdateQuantity,
  compact = false,
}: SpecialActionButtonProps) {
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={(e) => onAddItem(dish, e.currentTarget)}
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#C9A227] text-[#0b2217] font-medium hover:bg-[#d8b339] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'h-9 px-4 text-xs sm:text-sm' : 'h-11 px-6 text-sm'
        }`}
      >
        <Plus className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
        <span>Add to Order</span>
      </button>
    );
  }
  return (
    <div
      className={`inline-flex items-center gap-1 p-0.5 rounded-full bg-[#C9A227] text-[#0b2217] ${
        compact ? 'h-9' : 'h-11 px-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onUpdateQuantity(dish.id, -1)}
        aria-label={`Decrease quantity of ${dish.name}`}
        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
      >
        <Minus className="w-4 h-4" aria-hidden="true" />
      </button>
      <span className="w-6 text-center text-sm font-semibold tabular-nums">{qty}</span>
      <button
        type="button"
        onClick={(e) => onAddItem(dish, e.currentTarget)}
        aria-label={`Increase quantity of ${dish.name}`}
        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
