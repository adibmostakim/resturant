import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Leaf, Minus, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory, type MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { DishMedia } from './DishMedia';
import { MealPlanner } from './MealPlanner';
import { SectionHeading } from './SectionHeading';

interface MenuSectionProps {
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onAddCombo: (items: { dish: MenuItem; quantity: number }[], sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  getItemQuantity: (id: string) => number;
  onInspectDish: (dish: MenuItem) => void;
}

type CategoryFilter = 'All' | MenuCategory;

const ALL_TABS: CategoryFilter[] = ['All', ...MENU_CATEGORIES];

export function MenuSection({
  onAddItem,
  onAddCombo,
  onUpdateQuantity,
  getItemQuantity,
  onInspectDish,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (vegOnly && !item.isVegetarian) return false;
      if (spicyOnly && !item.isSpicy) return false;
      if (q) {
        const hay = `${item.name} ${item.banglaName ?? ''} ${item.description} ${item.story} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, vegOnly, spicyOnly]);

  const hasFilters =
    activeCategory !== 'All' || searchQuery.trim() !== '' || vegOnly || spicyOnly;

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setVegOnly(false);
    setSpicyOnly(false);
  };

  return (
    <section
      id="menu"
      className="py-24 sm:py-32 lg:py-36 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            kicker="Our Menu"
            title="Cooked fresh in small batches."
            description="Explore all 28 Bangladeshi and Indian dishes. Tap any card to read its story, taste profile, spice meter, and suggested table combo."
          />

          <p className="text-sm text-[#4C5952] dark:text-[#C8C3B3] tabular-nums">
            Showing {filteredItems.length} of {MENU_ITEMS.length} dishes
          </p>
        </div>

        {/* Sticky Category Tabs kept visible through the entire menu section */}
        <div className="sticky top-16 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 mt-10 py-3 bg-[#F7F1E3]/95 dark:bg-[#0b1b13]/95 backdrop-blur-md border-y border-[#123524]/10 dark:border-[#F5EFE0]/10">
          <div className="max-w-7xl mx-auto overflow-x-auto pb-0.5">
            <div
              role="tablist"
              aria-label="Menu categories"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFE7D4] dark:bg-[#13291d] border border-[#123524]/10 dark:border-[#F5EFE0]/10"
            >
              {ALL_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`relative px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#F7F1E3] dark:text-[#0b2217]'
                        : 'text-[#123524]/75 hover:text-[#123524] dark:text-[#F5EFE0]/75 dark:hover:text-[#F5EFE0]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menuCategoryHighlight"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#123524] dark:bg-[#C9A227]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Search & Dietary Filter Toolbar */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#4C5952] dark:text-[#B8B2A2] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, ilish, paneer, naan..."
              aria-label="Search menu dishes"
              className="w-full h-11 pl-11 pr-10 rounded-full bg-white/85 dark:bg-[#13291d] border border-[#123524]/15 dark:border-[#F5EFE0]/15 text-sm text-[#1A241F] dark:text-[#F5EFE0] placeholder:text-[#4C5952]/70 dark:placeholder:text-[#B8B2A2]/70 focus:outline-none focus:border-[#C9A227]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="w-7 h-7 rounded-full flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4C5952] dark:text-[#B8B2A2] hover:bg-[#123524]/10 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`h-11 px-4 rounded-full inline-flex items-center gap-2 text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                vegOnly
                  ? 'bg-[#123524] border-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:border-[#C9A227] dark:text-[#0b2217]'
                  : 'bg-transparent border-[#123524]/20 dark:border-[#F5EFE0]/20 text-[#123524] dark:text-[#F5EFE0] hover:border-[#123524]/50 dark:hover:border-[#C9A227]'
              }`}
            >
              <Leaf className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Vegetarian</span>
            </button>

            <button
              type="button"
              onClick={() => setSpicyOnly((s) => !s)}
              aria-pressed={spicyOnly}
              className={`h-11 px-4 rounded-full inline-flex items-center gap-2 text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                spicyOnly
                  ? 'bg-[#8A2F1C] border-[#8A2F1C] text-[#F7F1E3]'
                  : 'bg-transparent border-[#123524]/20 dark:border-[#F5EFE0]/20 text-[#123524] dark:text-[#F5EFE0] hover:border-[#123524]/50 dark:hover:border-[#C9A227]'
              }`}
            >
              <Flame className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Spicy</span>
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="h-11 px-3 text-sm font-medium text-[#9E7D14] dark:text-[#E3C668] hover:underline cursor-pointer whitespace-nowrap"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Budget-aware Meal Planner */}
        <MealPlanner onAddCombo={onAddCombo} />

        {/* Unified 28-dish Card Grid: 3 cols desktop, 2 tablet, 1 phone */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center rounded-2xl border border-dashed border-[#123524]/20 dark:border-[#F5EFE0]/20">
            <p className="font-display text-2xl text-[#123524] dark:text-[#F5EFE0]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#4C5952] dark:text-[#C8C3B3]">
              Try clearing a dietary filter or searching for another dish name.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 h-10 px-5 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium cursor-pointer"
            >
              Show full menu
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((dish, idx) => {
                const qty = getItemQuantity(dish.id);
                const meta: string[] = [dish.category];
                if (dish.isVegetarian) meta.push('Vegetarian');
                if (dish.isSpicy) meta.push('Spicy');

                return (
                  <motion.article
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      layout: { type: 'spring', stiffness: 320, damping: 32 },
                      duration: 0.42,
                      delay: Math.min((idx % 3) * 0.05, 0.15),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col rounded-2xl overflow-hidden bg-white/85 dark:bg-[#11271b] border border-[#123524]/10 dark:border-[#F5EFE0]/12 shadow-xs hover:shadow-lg transition-shadow duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectDish(dish)}
                      aria-label={`View story and details for ${dish.name}`}
                      className="block w-full aspect-[4/3] overflow-hidden bg-[#123524]/10 dark:bg-[#0b2217] cursor-pointer"
                    >
                      <motion.div
                        layoutId={`dish-media-${dish.id}`}
                        className="w-full h-full"
                      >
                        <DishMedia
                          dish={dish}
                          className="w-full h-full"
                          imageClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </motion.div>
                    </button>

                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <p className="text-xs text-[#4C5952] dark:text-[#C8C3B3] mb-1.5 flex flex-wrap items-center gap-1.5">
                        {meta.map((part, i) => (
                          <span key={part} className="inline-flex items-center gap-1.5">
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span
                              className={
                                part === 'Vegetarian'
                                  ? 'text-[#1E603A] dark:text-[#9AD9B0] font-medium'
                                  : part === 'Spicy'
                                    ? 'text-[#9A3412] dark:text-[#F6B28B] font-medium'
                                    : ''
                              }
                            >
                              {part}
                            </span>
                          </span>
                        ))}
                      </p>

                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onInspectDish(dish)}
                          className="text-left cursor-pointer"
                        >
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#123524] dark:text-[#F5EFE0] leading-snug group-hover:text-[#9E7D14] dark:group-hover:text-[#E3C668] transition-colors">
                            {dish.name}
                          </h3>
                        </button>
                        <span className="text-base font-semibold text-[#123524] dark:text-[#E3C668] tabular-nums whitespace-nowrap shrink-0">
                          {formatBDT(dish.price)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#4C5952] dark:text-[#C8C3B3] line-clamp-2 flex-1">
                        {dish.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#123524]/10 dark:border-[#F5EFE0]/12 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onInspectDish(dish)}
                          className="text-xs font-medium text-[#9E7D14] dark:text-[#E3C668] hover:underline cursor-pointer"
                        >
                          Story &amp; pairing
                        </button>
                        <MenuQtyControl
                          dish={dish}
                          qty={qty}
                          onAddItem={onAddItem}
                          onUpdateQuantity={onUpdateQuantity}
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

interface MenuQtyControlProps {
  dish: MenuItem;
  qty: number;
  onAddItem: (dish: MenuItem, sourceEl?: HTMLElement | null) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

function MenuQtyControl({ dish, qty, onAddItem, onUpdateQuantity }: MenuQtyControlProps) {
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={(e) => onAddItem(dish, e.currentTarget)}
        aria-label={`Add ${dish.name} to order`}
        className="inline-flex items-center gap-1 h-8 px-3.5 rounded-full border border-[#123524]/25 dark:border-[#F5EFE0]/25 text-xs font-medium text-[#123524] dark:text-[#F5EFE0] hover:bg-[#123524] hover:border-[#123524] hover:text-[#F7F1E3] dark:hover:bg-[#C9A227] dark:hover:border-[#C9A227] dark:hover:text-[#0b2217] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Plus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
        <span>Add</span>
      </button>
    );
  }
  return (
    <div className="inline-flex items-center gap-0.5 h-8 p-0.5 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] shrink-0">
      <button
        type="button"
        onClick={() => onUpdateQuantity(dish.id, -1)}
        aria-label={`Decrease quantity of ${dish.name}`}
        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 dark:hover:bg-black/10 cursor-pointer"
      >
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      <span className="w-6 text-center text-xs font-semibold tabular-nums">{qty}</span>
      <button
        type="button"
        onClick={(e) => onAddItem(dish, e.currentTarget)}
        aria-label={`Increase quantity of ${dish.name}`}
        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 dark:hover:bg-black/10 cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
