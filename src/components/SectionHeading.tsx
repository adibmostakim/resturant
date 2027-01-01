import { motion } from 'framer-motion';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${alignment} max-w-2xl`}
    >
      <span
        className={`text-xs font-medium tracking-[0.14em] mb-3 ${
          light ? 'text-[#E3C668]' : 'text-[#9E7D14] dark:text-[#C9A227]'
        }`}
      >
        {kicker}
      </span>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight [text-wrap:balance] ${
          light ? 'text-[#F7F1E3]' : 'text-[#123524] dark:text-[#F5EFE0]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15px] sm:text-base leading-relaxed max-w-[62ch] ${
            light ? 'text-[#F7F1E3]/80' : 'text-[#4C5952] dark:text-[#C8C3B3]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
