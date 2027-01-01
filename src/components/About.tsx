import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SITE_IMAGES } from '../config/menu';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function About() {
  const prefersReduced = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      id="about"
      className="py-24 sm:py-32 lg:py-36 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial staggered magazine spread: text left-offset top, wide parallax frame right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:pt-8 flex flex-col justify-between">
            <SectionHeading
              kicker="Our Story"
              title="Three generations of recipes, cooked without hurry."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#35423B] dark:text-[#D5CFC0]"
            >
              <p>
                Spice Garden began as a modest family table in Dhaka with a single brass handi,
                hand-roasted spices ground each morning, and recipes carried from Old Dhaka and
                North Indian kitchens.
              </p>
              <p>
                Today our menu pairs heirloom Bangladeshi comfort — mustard-steamed Hilsa, smoky
                eggplant bharta, fragrant chinigura polao — alongside velvety Indian curries and
                fresh clay-oven breads pulled straight to the table.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-6 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 flex items-baseline justify-between gap-4"
            >
              <div>
                <p className="font-display text-lg font-semibold text-[#123524] dark:text-[#F5EFE0]">
                  The Karim Family
                </p>
                <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2]">
                  Hosts &amp; Kitchen Stewards · Gulshan-2
                </p>
              </div>
              <span className="font-display text-2xl text-[#9E7D14] dark:text-[#E3C668] tabular-nums">
                Est. {RESTAURANT_CONFIG.established}
              </span>
            </motion.div>
          </div>

          <motion.div
            ref={imageWrapRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#123524]/10 dark:bg-[#163325]">
              <motion.div
                style={prefersReduced ? undefined : { y: imageY }}
                className="w-full h-[110%] -mt-[5%] will-change-transform"
              >
                <SafeImage
                  src={SITE_IMAGES.diningRoom.src}
                  mobileSrc={SITE_IMAGES.diningRoom.mobileSrc}
                  alt="Warm emerald green dining room at Spice Garden in Gulshan-2 with teak tables and brass pendant lamps"
                  className="w-full h-full object-cover"
                  fallbackLabel="Spice Garden Dining Room"
                />
              </motion.div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4C5952] dark:text-[#B8B2A2]">
              <span>Main courtyard dining room · House 14, Road 71</span>
              <span className="tabular-nums">Afternoon service</span>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column hairline facts strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 sm:mt-24 pt-10 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {RESTAURANT_CONFIG.highlights.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#123524] dark:text-[#E3C668] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-[#4C5952] dark:text-[#B8B2A2]">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
