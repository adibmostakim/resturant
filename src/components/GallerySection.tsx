import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/content';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const close = useCallback(() => setActiveIndex(null), []);
  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);
  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, goPrev, goNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 lg:py-36 bg-[#EFE7D4]/55 dark:bg-[#0f2419] border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionHeading
            kicker="Gallery"
            title="Inside the kitchen & dining room."
            description="Select any of our 10 photographs to open the full-screen viewer. Use arrow keys or Escape to navigate."
          />
        </div>

        {/* True CSS multi-column masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="break-inside-avoid group"
            >
              <button
                type="button"
                onClick={() => {
                  setDirection(1);
                  setActiveIndex(idx);
                }}
                aria-label={`View larger photograph: ${item.title}`}
                className="relative block w-full overflow-hidden rounded-2xl bg-[#123524]/10 dark:bg-[#163325] text-left cursor-pointer"
              >
                <div className={`w-full ${item.aspectClass} overflow-hidden`}>
                  <SafeImage
                    src={item.src}
                    mobileSrc={item.mobileSrc}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2217]/85 via-[#0b2217]/15 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-[#F7F1E3]">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-semibold leading-snug">{item.title}</p>
                      <p className="text-xs text-[#F7F1E3]/80 mt-0.5">{item.caption}</p>
                    </div>
                    <Expand className="w-4 h-4 shrink-0 text-[#E3C668]" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-screen Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo gallery viewer: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-[#07140d]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 text-[#F7F1E3]"
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm text-[#F7F1E3]/80 tabular-nums">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery viewer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center image + prev/next controls */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-2 lg:left-6 z-10 w-12 h-12 rounded-full bg-black/45 hover:bg-black/70 border border-white/15 items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: direction * 36, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -36, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center"
                >
                  <SafeImage
                    src={activeItem.src}
                    mobileSrc={activeItem.mobileSrc}
                    alt={activeItem.alt}
                    fallbackLabel={activeItem.title}
                    className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-2 lg:right-6 z-10 w-12 h-12 rounded-full bg-black/45 hover:bg-black/70 border border-white/15 items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Caption + mobile navigation */}
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-5xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F7F1E3]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#F7F1E3]/75 mt-0.5">{activeItem.caption}</p>
              </div>
              <div className="flex sm:hidden items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex-1 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center gap-1.5 text-sm cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex-1 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center gap-1.5 text-sm cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
