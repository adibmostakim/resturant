import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/content';
import { SectionHeading } from './SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-[#EFE7D4]/55 dark:bg-[#0f2419] border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            kicker="FAQ"
            title="Questions before you visit."
            description="Practical details on halal sourcing, spice levels, Friday hours, WhatsApp delivery, and family gatherings."
          />
        </div>

        <div className="lg:col-span-7 divide-y divide-[#123524]/15 dark:divide-[#F5EFE0]/15 border-y border-[#123524]/15 dark:border-[#F5EFE0]/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-[#123524] dark:text-[#F5EFE0] group-hover:text-[#9E7D14] dark:group-hover:text-[#E3C668] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#123524]/70 dark:text-[#E3C668] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm sm:text-[15px] leading-relaxed text-[#4C5952] dark:text-[#C8C3B3] max-w-[64ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
