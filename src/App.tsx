/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CartDrawer } from './components/CartDrawer';
import { ChefSpecials } from './components/ChefSpecials';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { useCart } from './hooks/useCart';
import { useTheme } from './hooks/useTheme';
import { getRestaurantOpenStatus } from './utils/dhakaTime';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getRestaurantOpenStatus());

  // Refresh Dhaka Open/Closed status every 60 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getRestaurantOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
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
        />

        <main>
          <Hero openStatus={openStatus} />
          <About />
          <ChefSpecials
            onAddItem={cart.addItem}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
          />
          <MenuSection
            onAddItem={cart.addItem}
            onUpdateQuantity={cart.updateQuantity}
            getItemQuantity={cart.getItemQuantity}
          />
          <GallerySection />
          <ReviewsSection />
          <FaqSection />
          <ReservationSection />
          <ContactSection openStatus={openStatus} />
        </main>

        <Footer />

        <FloatingActions />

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
