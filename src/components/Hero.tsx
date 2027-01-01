import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MENU_IMAGES } from '../config/menu';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import type { OpenStatus } from '../utils/dhakaTime';
import { SafeImage } from './SafeImage';

interface HeroProps {
  openStatus: OpenStatus;
}

const HEADLINE_WORDS = ['Warm', 'Dhaka', 'hospitality,', 'served', 'from', 'the', 'copper', 'handi.'];

export function Hero({ openStatus }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0b2217] text-[#F7F1E3]"
    >
      {/* Slowly zooming editorial background photograph */}
      <motion.div
        initial={{ scale: 1.0 }}
        animate={{ scale: 1.07 }}
        transition={{ duration: 18, ease: 'easeOut' }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <SafeImage
          src={MENU_IMAGES.hero}
          alt="Candlelit royal Bangladeshi and Indian family feast at Spice Garden with steaming Kacchi Biryani in a brass handi"
          priority
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured dark scrims for strong readability across all viewport widths */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b2217]/95 via-[#0b2217]/55 to-[#0b2217]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0b2217]/80 via-[#0b2217]/25 to-transparent"
      />

      {/* Top spacer matching fixed header */}
      <div className="h-16 relative z-20" aria-hidden="true" />

      {/* Primary Hero Content */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#E3C668] mb-5"
        >
          {RESTAURANT_CONFIG.address.line2} · Since {RESTAURANT_CONFIG.established}
        </motion.p>

        <h1 className="font-display font-semibold text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[1.08] tracking-tight max-w-3xl [text-wrap:balance]">
          {HEADLINE_WORDS.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.1 + index * 0.065,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block mr-[0.26em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg text-[#F7F1E3]/85 max-w-[56ch] leading-relaxed"
        >
          A family dining room celebrating slow-cooked Bangladeshi classics, Old Dhaka biryanis,
          and charcoal-fired Indian dishes made to share across the table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#C9A227] text-[#0b2217] font-medium text-sm sm:text-[15px] hover:bg-[#d8b339] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <a
            href="#reserve"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-[#F7F1E3]/45 text-[#F7F1E3] font-medium text-sm sm:text-[15px] hover:bg-[#F7F1E3]/10 transition-colors whitespace-nowrap shrink-0"
          >
            Reserve a Table
          </a>
        </motion.div>
      </div>

      {/* Bottom status strip: live Dhaka hours + quiet scroll cue */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-7 pt-4 border-t border-[#F7F1E3]/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#F7F1E3]/85">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span
            className={`font-semibold ${openStatus.isOpen ? 'text-[#9AD9B0]' : 'text-[#F1C49A]'}`}
          >
            {openStatus.label}
          </span>
          <span aria-hidden="true">·</span>
          <span>{openStatus.detail}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline text-[#F7F1E3]/65 tabular-nums">
            Dhaka time {openStatus.dhakaNow.timeLabel}
          </span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-1.5 text-[#F7F1E3]/80 hover:text-[#E3C668] transition-colors whitespace-nowrap"
        >
          <span>Scroll to discover</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
