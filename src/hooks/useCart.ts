import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS, type MenuItem } from '../config/menu';
import { RESTAURANT_CONFIG } from '../config/restaurant';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

const STORAGE_KEY = 'spice-garden-cart-v1';

function loadSavedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Map(MENU_ITEMS.map((item) => [item.id, item]));
    return parsed
      .filter((entry) => entry && typeof entry.id === 'string' && validIds.has(entry.id))
      .map((entry) => {
        const canonical = validIds.get(entry.id)!;
        const qty = Math.max(1, Math.min(99, Number(entry.quantity) || 1));
        return {
          id: canonical.id,
          name: canonical.name,
          price: canonical.price,
          quantity: qty,
          image: canonical.image,
        };
      });
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadSavedCart);
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = useCallback((dish: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === dish.id);
      if (existing) {
        return prev.map((i) =>
          i.id === dish.id ? { ...i, quantity: Math.min(99, i.quantity + 1) } : i,
        );
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          quantity: 1,
          image: dish.image,
        },
      ];
    });
  }, []);

  const addMultiple = useCallback((entries: { dish: MenuItem; quantity: number }[]) => {
    setItems((prev) => {
      const map = new Map(prev.map((i) => [i.id, { ...i }]));
      for (const { dish, quantity } of entries) {
        const safeQty = Math.max(1, Math.min(99, Math.round(quantity)));
        const existing = map.get(dish.id);
        if (existing) {
          existing.quantity = Math.min(99, existing.quantity + safeQty);
        } else {
          map.set(dish.id, {
            id: dish.id,
            name: dish.name,
            price: dish.price,
            quantity: safeQty,
            image: dish.image,
          });
        }
      }
      return [...map.values()];
    });
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.min(99, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const deliveryFee = useMemo(() => {
    if (fulfillment === 'pickup' || subtotal === 0) return 0;
    return subtotal >= RESTAURANT_CONFIG.freeDeliveryAbove
      ? 0
      : RESTAURANT_CONFIG.deliveryFee;
  }, [fulfillment, subtotal]);

  const total = subtotal + deliveryFee;

  const getItemQuantity = useCallback(
    (id: string) => items.find((i) => i.id === id)?.quantity ?? 0,
    [items],
  );

  return {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    fulfillment,
    setFulfillment,
    addItem,
    addMultiple,
    updateQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
  };
}
