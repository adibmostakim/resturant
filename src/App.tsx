/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { ChefSpecials } from './components/ChefSpecials';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { FlyToCartLayer, type FlyParticle } from './components/FlyToCartLayer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { PhotoBand } from './components/PhotoBand';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import type { MenuItem } from './config/menu';
import { useCart } from './hooks/useCart';
import { useTheme } from './hooks/useTheme';
import { getRestaurantOpenStatus } from './utils/dhakaTime';

// Lazy-load heavy interactive bundles (Gallery, Dish Popup, Cart Drawer) for fast initial paint
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection })),
);
const DishDetailModal = lazy(() =>
  import('./components/DishDetailModal').then((m) => ({ default: m.DishDetailModal })),
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer })),
);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [particles, setParticles] = useState<FlyParticle[]>([]);
  const particleIdRef = useRef(0);
  const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  const [openStatus, setOpenStatus] = useState(() => getRestaurantOpenStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getRestaurantOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const spawnFlyParticle = useCallback((sourceEl?: HTMLElement | null) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sourceEl || !cartButtonRef.current) return;

    const fromRect = sourceEl.getBoundingClientRect();
    const toRect = cartButtonRef.current.getBoundingClientRect();
    const id = ++particleIdRef.current;

    setParticles((prev) => [
      ...prev,
      {
        id,
        startX: fromRect.left + fromRect.width / 2,
        startY: fromRect.top + fromRect.height / 2,
        endX: toRect.left + toRect.width / 2,
        endY: toRect.top + toRect.height / 2,
      },
    ]);
  }, []);

  const handleAddItem = useCallback(
    (dish: MenuItem, sourceEl?: HTMLElement | null) => {
      cart.addItem(dish);
      spawnFlyParticle(sourceEl);
    },
    [cart, spawnFlyParticle],
  );

  const handleAddCombo = useCallback(
    (entries: { dish: MenuItem; quantity: number }[], sourceEl?: HTMLElement | null) => {
      cart.addMultiple(entries);
      spawnFlyParticle(sourceEl);
    },
    [cart, spawnFlyParticle],
  );

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const [hasOpenedDish, setHasOpenedDish] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);

  const openCart = useCallback(() => {
    setHasOpenedCart(true);
    setCartOpen(true);
  }, []);

  const inspectDish = useCallback((dish: MenuItem) => {
    setHasOpenedDish(true);
    setSelectedDish(dish);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F1E3] dark:bg-[#0b1b13] text-[#1A241F] dark:text-[#F5EFE0] transition-colors duration-300">
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#C9A227] focus:text-[#0b2217] focus:font-medium"
        >
          Skip to menu
        </a>

        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          cartCount={cart.itemCount}
          onOpenCart={openCart}
          cartButtonRef={cartButtonRef}
        />

        <main>
          <Hero openStatus={openStatus} />
          <About />
          <ChefSpecials
            onAddItem={handleAddItem}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
            onInspectDish={inspectDish}
          />
          <MenuSection
            onAddItem={handleAddItem}
            onAddCombo={handleAddCombo}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
            onInspectDish={inspectDish}
          />
          <Suspense
            fallback={
              <section
                id="gallery"
                aria-busy="true"
                className="py-24 sm:py-32 bg-[#EFE7D4]/55 dark:bg-[#0f2419] text-center text-sm text-[#4C5952] dark:text-[#C8C3B3]"
              >
                Loading gallery…
              </section>
            }
          >
            <GallerySection />
          </Suspense>
          <ReviewsSection />
          <PhotoBand />
          <ReservationSection />
          <FaqSection />
          <ContactSection openStatus={openStatus} />
        </main>

        <Footer />

        <FloatingActions />

        <FlyToCartLayer particles={particles} onComplete={removeParticle} />

        <Suspense fallback={null}>
          {hasOpenedDish && (
            <DishDetailModal
              dish={selectedDish}
              onClose={() => setSelectedDish(null)}
              quantity={selectedDish ? cart.getItemQuantity(selectedDish.id) : 0}
              onAddItem={handleAddItem}
              onAddCombo={handleAddCombo}
              onUpdateQuantity={cart.updateQuantity}
              onSelectDish={inspectDish}
            />
          )}
        </Suspense>

        <Suspense fallback={null}>
          {hasOpenedCart && (
            <CartDrawer
              isOpen={cartOpen}
              onClose={() => setCartOpen(false)}
              items={cart.items}
              fulfillment={cart.fulfillment}
              onChangeFulfillment={cart.setFulfillment}
              subtotal={cart.subtotal}
              deliveryFee={cart.deliveryFee}
              total={cart.total}
              onUpdateQuantity={cart.updateQuantity}
              onRemoveItem={cart.removeItem}
              onClearCart={cart.clearCart}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
