import { useEffect, useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  cartButtonRef: RefObject<HTMLButtonElement | null>;
}

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#specials', id: 'specials', label: 'Specials' },
  { href: '#menu', id: 'menu', label: 'Menu' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#reserve', id: 'reserve', label: 'Reserve' },
];

export function Header({
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  cartButtonRef,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy using IntersectionObserver to highlight current section in view
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const overHero = !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          overHero
            ? 'bg-gradient-to-b from-[#0b2217]/80 to-transparent text-[#F7F1E3]'
            : 'bg-[#F7F1E3]/95 dark:bg-[#0b1b13]/95 backdrop-blur-md text-[#123524] dark:text-[#F5EFE0] border-b border-[#123524]/10 dark:border-[#F5EFE0]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-lg sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            {RESTAURANT_CONFIG.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors group ${
                    overHero
                      ? isActive
                        ? 'text-[#E3C668]'
                        : 'text-[#F7F1E3]/90 hover:text-[#F7F1E3]'
                      : isActive
                        ? 'text-[#123524] dark:text-[#E3C668]'
                        : 'text-[#123524]/70 hover:text-[#123524] dark:text-[#F5EFE0]/70 dark:hover:text-[#F5EFE0]'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#C9A227]"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A227] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                overHero
                  ? 'hover:bg-white/10 text-[#F7F1E3]'
                  : 'hover:bg-[#123524]/8 dark:hover:bg-white/10 text-[#123524] dark:text-[#F5EFE0]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <motion.button
              ref={cartButtonRef}
              key={cartCount}
              animate={cartCount > 0 ? { scale: [1, 1.07, 1] } : undefined}
              transition={{ duration: 0.28 }}
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order cart (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
              className={`h-9 sm:h-10 px-3 sm:px-4 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                overHero
                  ? 'bg-[#C9A227] text-[#0b2217] hover:bg-[#d8b339]'
                  : 'bg-[#123524] text-[#F7F1E3] hover:bg-[#1a4731] dark:bg-[#C9A227] dark:text-[#0b2217] dark:hover:bg-[#d8b339]'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>Order</span>
              {cartCount > 0 && (
                <span className="tabular-nums text-xs font-semibold">({cartCount})</span>
              )}
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                overHero
                  ? 'hover:bg-white/10 text-[#F7F1E3]'
                  : 'hover:bg-[#123524]/8 dark:hover:bg-white/10 text-[#123524] dark:text-[#F5EFE0]'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 md:hidden bg-[#0b1b13]/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mt-16 bg-[#F7F1E3] dark:bg-[#0f2419] border-b border-[#123524]/12 dark:border-[#F5EFE0]/12 px-5 py-6 shadow-xl"
            >
              <ul className="flex flex-col divide-y divide-[#123524]/10 dark:divide-[#F5EFE0]/10">
                {[...NAV_LINKS, { href: '#faq', id: 'faq', label: 'FAQ' }, { href: '#contact', id: 'contact', label: 'Contact' }].map(
                  (link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between py-3.5 text-lg font-display transition-colors ${
                            isActive
                              ? 'text-[#9E7D14] dark:text-[#E3C668] font-semibold'
                              : 'text-[#123524] dark:text-[#F5EFE0] hover:text-[#9E7D14] dark:hover:text-[#C9A227]'
                          }`}
                        >
                          <span>{link.label}</span>
                          <span className="text-sm font-sans opacity-50" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </li>
                    );
                  },
                )}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
