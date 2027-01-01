/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CartDrawer } from './components/CartDrawer';
import { ChefSpecials } from './components/ChefSpecials';
import { ContactSection } from './components/ContactSection';
import { DishDetailModal } from './components/DishDetailModal';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { FlyToCartLayer, type FlyParticle } from './components/FlyToCartLayer';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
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

  const handleAddItem = useCallback(
    (dish: MenuItem, sourceEl?: HTMLElement | null) => {
      cart.addItem(dish);

      // Spawn GPU-accelerated fly-to-cart dot unless reduced motion is preferred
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
    },
    [cart],
  );

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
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
          onOpenCart={() => setCartOpen(true)}
          cartButtonRef={cartButtonRef}
        />

        <main>
          <Hero openStatus={openStatus} />
          <About />
          <ChefSpecials
            onAddItem={handleAddItem}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
            onInspectDish={setSelectedDish}
          />
          <MenuSection
            onAddItem={handleAddItem}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
            onInspectDish={setSelectedDish}
          />
          <GallerySection />
          <ReviewsSection />
          <PhotoBand />
          <ReservationSection />
          <FaqSection />
          <ContactSection openStatus={openStatus} />
        </main>

        <Footer />

        <FloatingActions />

        <FlyToCartLayer particles={particles} onComplete={removeParticle} />

        <DishDetailModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          quantity={selectedDish ? cart.getItemQuantity(selectedDish.id) : 0}
          onAddItem={handleAddItem}
          onUpdateQuantity={cart.updateQuantity}
        />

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
      </div>
    </MotionConfig>
  );
}
