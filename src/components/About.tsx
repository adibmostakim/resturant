import { motion } from 'framer-motion';
import { MENU_IMAGES } from '../config/menu';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 lg:py-32 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Asymmetric editorial image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl bg-[#123524]/10 dark:bg-[#163325]">
              <SafeImage
                src={MENU_IMAGES.diningRoom}
                alt="Warm emerald green dining room at Spice Garden in Gulshan-2 with teak tables and brass pendant lamps"
                className="w-full h-full object-cover"
                fallbackLabel="Spice Garden Dining Room"
              />
            </div>
            <p className="mt-3 text-xs text-[#4C5952] dark:text-[#B8B2A2]">
              The main courtyard room, House 14, Road 71, Gulshan-2.
            </p>
          </motion.div>

          {/* Story column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <SectionHeading
              kicker="Our Story"
              title="Three generations of recipes, cooked without hurry."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.7] text-[#35423B] dark:text-[#D5CFC0]"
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
              <p>
                Whether it is a Friday family lunch after prayer or a quiet weeknight dinner, we
                keep the room unhurried, the portions generous, and the hospitality warm.
              </p>
            </motion.div>

            <div className="mt-8 pt-6 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 flex items-center gap-6">
              <div>
                <p className="font-display text-lg font-semibold text-[#123524] dark:text-[#F5EFE0]">
                  The Karim Family
                </p>
                <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2]">
                  Hosts &amp; Kitchen Stewards · Dhaka
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column hairline facts strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 pt-10 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 grid grid-cols-2 lg:grid-cols-4 gap-8"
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
