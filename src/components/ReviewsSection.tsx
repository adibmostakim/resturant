import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../config/content';
import { SectionHeading } from './SectionHeading';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <SectionHeading
            kicker="Guest Notes (Samples)"
            title="Tables remembered around Dhaka."
            description="Illustrative sample reviews showing how Spice Garden presents guest stories."
          />
          <span className="text-xs font-medium text-[#9E7D14] dark:text-[#E3C668] whitespace-nowrap">
            Sample content for demonstration
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between py-6 border-t border-[#123524]/20 dark:border-[#F5EFE0]/20"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C9A227] mb-4"
                  aria-label={`Rated ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-xs text-[#4C5952] dark:text-[#B8B2A2] tabular-nums">
                    {review.rating}.0 / 5
                  </span>
                </div>

                <p className="font-display text-lg leading-relaxed text-[#123524] dark:text-[#F5EFE0]">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#123524]/10 dark:border-[#F5EFE0]/10">
                <p className="text-sm font-semibold text-[#123524] dark:text-[#F5EFE0]">
                  {review.name}
                </p>
                <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2] mt-0.5">
                  {review.neighborhood} · {review.date}
                </p>
                <p className="text-xs text-[#9E7D14] dark:text-[#E3C668] mt-1">
                  Ordered: {review.ordered}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
