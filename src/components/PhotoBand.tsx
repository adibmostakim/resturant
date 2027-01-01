import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SITE_IMAGES } from '../config/menu';
import { SafeImage } from './SafeImage';

export function PhotoBand() {
  const prefersReduced = useReducedMotion();
  const bandRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={bandRef}
      aria-label="Atmosphere interlude"
      className="relative h-[52vh] min-h-[340px] max-h-[540px] w-full overflow-hidden bg-[#0b2217] flex items-center justify-center"
    >
      <motion.div
        style={prefersReduced ? undefined : { y: parallaxY }}
        className="absolute inset-0 h-[120%] -top-[10%] w-full will-change-transform"
      >
        <SafeImage
          src={SITE_IMAGES.courtyard.src}
          mobileSrc={SITE_IMAGES.courtyard.mobileSrc}
          alt="Warm brass lanterns glowing along Spice Garden's twilight veranda overlooking lush greenery"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Twilight Courtyard Veranda"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b2217]/80 via-[#0b2217]/45 to-[#0b2217]/65"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto px-6 text-center text-[#F7F1E3]"
      >
        <p className="text-xs font-medium tracking-[0.18em] text-[#E3C668] mb-3">
          Evenings at Road 71
        </p>
        <p className="font-display text-2xl sm:text-3xl lg:text-[2.6rem] font-medium leading-[1.2] [text-wrap:balance]">
          “Lantern light, whole roasted spices, and a table kept warm until the last story is told.”
        </p>
      </motion.div>
    </section>
  );
}
