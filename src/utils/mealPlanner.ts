import { MENU_ITEMS, type MenuItem } from '../config/menu';

export type MealPreference = 'any' | 'veg' | 'spicy';

export interface PlannedLine {
  dish: MenuItem;
  quantity: number;
}

export interface MealPlanResult {
  items: PlannedLine[];
  total: number;
  perPerson: number;
  withinBudget: boolean;
  summary: string;
}

export function suggestMealPlan(
  people: number,
  budget: number,
  preference: MealPreference,
): MealPlanResult {
  const safePeople = Math.max(1, Math.min(12, Math.round(people)));
  const safeBudget = Math.max(200, Math.round(budget));

  const pool = MENU_ITEMS.filter((item) => {
    if (preference === 'veg') return Boolean(item.isVegetarian);
    if (preference === 'spicy') return true; // prioritize spicy below while allowing breads/drinks to balance
    return true;
  });

  const scoreItem = (item: MenuItem): number => {
    let score = 0;
    if (item.isChefSpecial) score += 4;
    if (item.isPopular) score += 3;
    if (item.image) score += 2;
    if (preference === 'spicy' && item.isSpicy) score += 5;
    if (preference === 'veg' && item.isVegetarian) score += 3;
    return score;
  };

  const sortByScoreThenValue = (items: MenuItem[]) =>
    [...items].sort((a, b) => scoreItem(b) - scoreItem(a) || a.price - b.price);

  const mains = sortByScoreThenValue(
    pool.filter(
      (i) =>
        i.category === 'Biryanis & Rice' &&
        i.id !== 'rice-chinigura',
    ),
  );
  const curries = sortByScoreThenValue(
    pool.filter((i) => i.category === 'Bangladeshi Classics' || i.category === 'Indian Curries'),
  );
  const starters = sortByScoreThenValue(
    pool.filter((i) => i.category === 'Starters' || i.id === 'tandoor-royal-platter'),
  );
  const breads = sortByScoreThenValue(
    pool.filter((i) => i.category === 'Tandoor & Breads' && i.id !== 'tandoor-royal-platter'),
  );
  const rice = MENU_ITEMS.find((i) => i.id === 'rice-chinigura');
  const drinks = sortByScoreThenValue(
    pool.filter((i) => i.id === 'drink-borhani' || i.id === 'drink-mango-lassi'),
  );
  const desserts = sortByScoreThenValue(
    pool.filter((i) => i.id === 'dessert-firni' || i.id === 'dessert-shahi-tukda'),
  );

  const selected = new Map<string, PlannedLine>();
  let total = 0;

  const tryAdd = (dish: MenuItem | undefined, qty = 1): boolean => {
    if (!dish || qty <= 0) return false;
    const cost = dish.price * qty;
    if (total + cost > safeBudget) return false;
    const existing = selected.get(dish.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      selected.set(dish.id, { dish, quantity: qty });
    }
    total += cost;
    return true;
  };

  // Step 1: Primary anchor dish(es) scaled for people
  const mainCount = safePeople >= 4 ? 2 : 1;
  const primaryMain = mains[0];
  if (primaryMain && !tryAdd(primaryMain, mainCount)) {
    // Fallback to most affordable main in pool
    const cheapestMain = [...mains].sort((a, b) => a.price - b.price)[0];
    tryAdd(cheapestMain, 1);
  }

  // Step 2: Add complementary curry for groups or richer budgets
  const curryTarget = safePeople >= 5 ? 2 : 1;
  for (let c = 0; c < curries.length && c < curryTarget + 2; c += 1) {
    const curry = curries[c];
    if (selected.size >= 2 && safePeople === 1 && total > safeBudget * 0.65) break;
    if (tryAdd(curry, 1) && [...selected.values()].filter((x) => x.dish.category === 'Indian Curries' || x.dish.category === 'Bangladeshi Classics').length >= curryTarget) {
      break;
    }
  }

  // Step 3: Add starter if budget allows
  for (const starter of starters) {
    if (selected.has(starter.id)) continue;
    if (tryAdd(starter, 1)) break;
  }

  // Step 4: Add breads or steamed rice to round out curries
  const hasCurry = [...selected.values()].some(
    (l) => l.dish.category === 'Indian Curries' || l.dish.category === 'Bangladeshi Classics',
  );
  if (hasCurry && breads[0]) {
    const breadQty = Math.min(safePeople, 4);
    for (let q = breadQty; q >= 1; q -= 1) {
      if (tryAdd(breads[0], q)) break;
    }
  }
  if (hasCurry && rice && !selected.has(rice.id) && total + rice.price <= safeBudget) {
    tryAdd(rice, 1);
  }

  // Step 5: Add cooling drinks for the table
  const drinkChoice =
    preference === 'spicy'
      ? drinks.find((d) => d.id === 'drink-borhani') ?? drinks[0]
      : drinks[0];
  if (drinkChoice) {
    for (let q = Math.min(safePeople, 4); q >= 1; q -= 1) {
      if (tryAdd(drinkChoice, q)) break;
    }
  }

  // Step 6: Add dessert if room remains
  for (const dessert of desserts) {
    if (tryAdd(dessert, 1)) break;
  }

  // Edge case: budget is too tight for any full main — suggest best single affordable dish
  if (selected.size === 0) {
    const cheapest = [...pool].sort((a, b) => a.price - b.price)[0] ?? MENU_ITEMS[0];
    return {
      items: [{ dish: cheapest, quantity: 1 }],
      total: cheapest.price,
      perPerson: Math.round(cheapest.price / safePeople),
      withinBudget: cheapest.price <= safeBudget,
      summary: `Budget is tight for ${safePeople} ${
        safePeople === 1 ? 'person' : 'people'
      }. Our most affordable option is ${cheapest.name}.`,
    };
  }

  const lines = [...selected.values()];
  const prefLabel =
    preference === 'veg' ? 'vegetarian ' : preference === 'spicy' ? 'spiced ' : '';
  return {
    items: lines,
    total,
    perPerson: Math.round(total / safePeople),
    withinBudget: total <= safeBudget,
    summary: `A balanced ${prefLabel}table for ${safePeople} ${
      safePeople === 1 ? 'guest' : 'guests'
    } staying within your budget.`,
  };
}
