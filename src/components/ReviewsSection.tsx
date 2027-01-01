import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../config/content';
import { SectionHeading } from './SectionHeading';

export function ReviewsSection() {
  const [featured, ...others] = SAMPLE_REVIEWS;

  return (
    <section
      id="reviews"
      className="py-24 sm:py-32 lg:py-36 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <SectionHeading
            kicker="Guest Notes (Samples)"
            title="Tables remembered around Dhaka."
            description="Illustrative sample reviews demonstrating how guest reflections are presented."
          />
          <span className="text-xs font-medium text-[#9E7D14] dark:text-[#E3C668] whitespace-nowrap">
            Sample content for demonstration
          </span>
        </div>

        {/* Distinct composition: dramatic editorial lead quote left + 2 stacked concise notes right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {featured && (
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 py-8 lg:pr-8 border-t-2 border-[#C9A227] flex flex-col justify-between"
            >
              <div
                className="flex items-center gap-1 text-[#C9A227] mb-6"
                aria-label={`Rated ${featured.rating} out of 5 stars`}
              >
                {Array.from({ length: featured.rating }).map((_, starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
                <span className="ml-2 text-xs text-[#4C5952] dark:text-[#B8B2A2] tabular-nums">
                  {featured.rating}.0 / 5
                </span>
              </div>

              <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] text-[#123524] dark:text-[#F5EFE0] [text-wrap:balance]">
                “{featured.quote}”
              </p>

              <footer className="mt-8 pt-5 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-[#123524] dark:text-[#F5EFE0]">
                    {featured.name}
                  </p>
                  <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2] mt-0.5">
                    {featured.neighborhood} · {featured.date}
                  </p>
                </div>
                <p className="text-xs text-[#9E7D14] dark:text-[#E3C668]">
                  Ordered: {featured.ordered}
                </p>
              </footer>
            </motion.blockquote>
          )}

          <div className="lg:col-span-5 flex flex-col divide-y divide-[#123524]/15 dark:divide-[#F5EFE0]/15 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15">
            {others.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: 0.08 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-7"
              >
                <div
                  className="flex items-center gap-1 text-[#C9A227] mb-3"
                  aria-label={`Rated ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-display text-lg leading-relaxed text-[#123524] dark:text-[#F5EFE0]">
                  “{review.quote}”
                </p>
                <footer className="mt-4 text-xs text-[#4C5952] dark:text-[#B8B2A2] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-semibold text-[#123524] dark:text-[#F5EFE0]">
                    {review.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{review.neighborhood}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.date}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
