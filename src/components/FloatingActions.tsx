import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-center gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#F7F1E3] dark:bg-[#13291d] text-[#123524] dark:text-[#F5EFE0] border border-[#123524]/20 dark:border-[#F5EFE0]/20 shadow-lg flex items-center justify-center hover:bg-[#EFE7D4] dark:hover:bg-[#1b3a29] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Spice Garden on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] shadow-lg shadow-black/25 border border-[#C9A227]/40 flex items-center justify-center hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
}
