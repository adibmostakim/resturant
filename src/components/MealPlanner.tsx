import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Minus, Plus, SlidersHorizontal } from 'lucide-react';
import type { MenuItem } from '../config/menu';
import { formatBDT } from '../utils/format';
import { suggestMealPlan, type MealPreference } from '../utils/mealPlanner';

interface MealPlannerProps {
  onAddCombo: (items: { dish: MenuItem; quantity: number }[], sourceEl?: HTMLElement | null) => void;
}

const BUDGET_PRESETS = [1000, 1800, 3000, 5000];

export function MealPlanner({ onAddCombo }: MealPlannerProps) {
  const [open, setOpen] = useState(false);
  const [people, setPeople] = useState(2);
  const [budget, setBudget] = useState(1800);
  const [preference, setPreference] = useState<MealPreference>('any');
  const [addedFlash, setAddedFlash] = useState(false);

  const plan = useMemo(
    () => suggestMealPlan(people, budget, preference),
    [people, budget, preference],
  );

  const handleAddPlan = (el: HTMLElement | null) => {
    onAddCombo(plan.items, el);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1800);
  };

  return (
    <div className="mt-8 rounded-2xl border border-[#123524]/15 dark:border-[#F5EFE0]/15 bg-[#EFE7D4]/65 dark:bg-[#10261b] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#123524]/[0.03] dark:hover:bg-white/[0.03] transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <SlidersHorizontal
            className="w-4 h-4 text-[#9E7D14] dark:text-[#E3C668] shrink-0"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="font-display text-lg font-semibold text-[#123524] dark:text-[#F5EFE0]">
              Plan my meal
            </span>
            <span className="hidden sm:inline text-xs text-[#4C5952] dark:text-[#C8C3B3] ml-3">
              Pick guests, BDT budget &amp; preference for an instant table combo
            </span>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#123524] dark:text-[#E3C668] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
          >
            {/* Controls */}
            <div className="lg:col-span-5 space-y-5">
              {/* People */}
              <div className="flex items-center justify-between gap-4">
                <label className="text-xs font-medium tracking-wide text-[#123524] dark:text-[#E3C668]">
                  Number of people
                </label>
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/90 dark:bg-[#163325] border border-[#123524]/15 dark:border-[#F5EFE0]/15">
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.max(1, p - 1))}
                    aria-label="Decrease guests"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#123524]/10 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#123524] dark:text-[#F5EFE0]">
                    {people}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.min(10, p + 1))}
                    aria-label="Increase guests"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#123524]/10 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Budget */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="planner-budget"
                    className="text-xs font-medium tracking-wide text-[#123524] dark:text-[#E3C668]"
                  >
                    Total budget (BDT)
                  </label>
                  <span className="text-base font-semibold text-[#123524] dark:text-[#F5EFE0] tabular-nums">
                    {formatBDT(budget)}
                  </span>
                </div>
                <input
                  id="planner-budget"
                  type="range"
                  min={500}
                  max={8000}
                  step={100}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#123524] dark:accent-[#C9A227] cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBudget(preset)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                        budget === preset
                          ? 'bg-[#123524] border-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:border-[#C9A227] dark:text-[#0b2217]'
                          : 'border-[#123524]/20 dark:border-[#F5EFE0]/20 text-[#123524] dark:text-[#F5EFE0] hover:border-[#C9A227]'
                      }`}
                    >
                      {formatBDT(preset)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preference */}
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#123524] dark:text-[#E3C668]">
                  Style preference
                </p>
                <div className="grid grid-cols-3 p-1 rounded-full bg-white/80 dark:bg-[#163325] border border-[#123524]/15 dark:border-[#F5EFE0]/15">
                  {(
                    [
                      { id: 'any', label: 'Any' },
                      { id: 'veg', label: 'Vegetarian' },
                      { id: 'spicy', label: 'Spicy' },
                    ] as const
                  ).map((opt) => {
                    const active = preference === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreference(opt.id)}
                        aria-pressed={active}
                        className={`h-8 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217]'
                            : 'text-[#123524]/75 dark:text-[#F5EFE0]/75 hover:text-[#123524] dark:hover:text-[#F5EFE0]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Suggested Combo */}
            <div className="lg:col-span-7 bg-[#F7F1E3] dark:bg-[#0b1b13] rounded-2xl p-5 border border-[#123524]/12 dark:border-[#F5EFE0]/12 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#123524]/10 dark:border-[#F5EFE0]/10">
                  <p className="font-display text-lg font-semibold text-[#123524] dark:text-[#F5EFE0]">
                    Suggested combination
                  </p>
                  <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2] tabular-nums">
                    ~{formatBDT(plan.perPerson)} / person
                  </p>
                </div>

                <ul className="divide-y divide-[#123524]/10 dark:divide-[#F5EFE0]/10 text-sm">
                  {plan.items.map(({ dish, quantity }) => (
                    <li
                      key={dish.id}
                      className="py-2.5 flex items-baseline justify-between gap-3"
                    >
                      <span className="text-[#1A241F] dark:text-[#F5EFE0]">
                        <span className="font-semibold tabular-nums mr-1.5">{quantity}×</span>
                        {dish.name}
                      </span>
                      <span className="text-[#4C5952] dark:text-[#E3C668] font-medium tabular-nums shrink-0">
                        {formatBDT(dish.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#123524]/12 dark:border-[#F5EFE0]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#123524] dark:text-[#F5EFE0] tabular-nums">
                    Combo total: {formatBDT(plan.total)}{' '}
                    {plan.withinBudget ? (
                      <span className="text-xs font-normal text-[#1E603A] dark:text-[#9AD9B0]">
                        (saves {formatBDT(budget - plan.total)} under budget)
                      </span>
                    ) : (
                      <span className="text-xs font-normal text-[#9A3412] dark:text-[#F6B28B]">
                        (above budget)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2] mt-0.5">{plan.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleAddPlan(e.currentTarget)}
                  className="h-10 px-5 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  {addedFlash ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added combo</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add meal to order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
