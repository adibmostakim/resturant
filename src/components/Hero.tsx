import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../config/content';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import type { OpenStatus } from '../utils/dhakaTime';
import { SafeImage } from './SafeImage';

interface HeroProps {
  openStatus: OpenStatus;
}

const HEADLINE_WORDS = ['Warm', 'Dhaka', 'hospitality,', 'served', 'from', 'the', 'copper', 'handi.'];

export function Hero({ openStatus }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0b2217] text-[#F7F1E3]"
    >
      {/* Parallax + Crossfade background slides */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgParallaxY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.01 }}
            animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.06 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: 'easeInOut' },
              scale: { duration: 8, ease: 'easeOut' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <SafeImage
              src={activeSlide.src}
              mobileSrc={activeSlide.mobileSrc}
              alt={activeSlide.alt}
              priority={slideIndex === 0}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b2217]/95 via-[#0b2217]/55 to-[#0b2217]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0b2217]/82 via-[#0b2217]/28 to-transparent"
      />

      {/* Top spacer matching fixed header */}
      <div className="h-16 relative z-20 shrink-0" aria-hidden="true" />

      {/* Primary Hero Content — compact vertical budget so headline + buttons fit cleanly on 360x640 */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 lg:py-20">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] sm:text-sm font-medium tracking-[0.14em] text-[#E3C668] mb-3 sm:mb-5"
        >
          {RESTAURANT_CONFIG.address.line2} · Since {RESTAURANT_CONFIG.established}
        </motion.p>

        <h1 className="font-display font-semibold text-[clamp(1.95rem,5.2vw,4.5rem)] leading-[1.09] tracking-tight max-w-3xl [text-wrap:balance]">
          {HEADLINE_WORDS.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.08 + index * 0.055,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#F7F1E3]/85 max-w-[54ch] leading-relaxed"
        >
          A family dining room celebrating slow-cooked Bangladeshi classics, Old Dhaka biryanis,
          and charcoal-fired Indian dishes made to share across the table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-5 sm:px-7 rounded-full bg-[#C9A227] text-[#0b2217] font-medium text-sm sm:text-[15px] hover:bg-[#d8b339] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <a
            href="#reserve"
            className="inline-flex items-center justify-center h-11 sm:h-12 px-5 sm:px-7 rounded-full border border-[#F7F1E3]/45 text-[#F7F1E3] font-medium text-sm sm:text-[15px] hover:bg-[#F7F1E3]/10 transition-colors whitespace-nowrap shrink-0"
          >
            Reserve a Table
          </a>
        </motion.div>
      </div>

      {/* Bottom strip: Dhaka open status, slideshow controls, and scroll cue */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7 pt-3.5 border-t border-[#F7F1E3]/15 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#F7F1E3]/85">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={`font-semibold ${openStatus.isOpen ? 'text-[#9AD9B0]' : 'text-[#F1C49A]'}`}
          >
            {openStatus.label}
          </span>
          <span aria-hidden="true">·</span>
          <span>{openStatus.detail}</span>
          <span aria-hidden="true" className="hidden md:inline">
            ·
          </span>
          <span className="hidden md:inline text-[#F7F1E3]/65 tabular-nums">
            Dhaka time {openStatus.dhakaNow.timeLabel}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Slide controls + pause button */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Hero slideshow controls">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                  aria-pressed={active}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-6 bg-[#C9A227]' : 'w-2 bg-[#F7F1E3]/40 hover:bg-[#F7F1E3]/70'
                  }`}
                />
              );
            })}
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={isPaused}
              className="ml-1.5 w-8 h-8 rounded-full border border-[#F7F1E3]/30 hover:bg-[#F7F1E3]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href="#about"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#F7F1E3]/80 hover:text-[#E3C668] transition-colors whitespace-nowrap"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
