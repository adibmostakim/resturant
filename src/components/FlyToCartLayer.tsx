import { AnimatePresence, motion } from 'framer-motion';

export interface FlyParticle {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  label?: string;
}

interface FlyToCartLayerProps {
  particles: FlyParticle[];
  onComplete: (id: number) => void;
}

export function FlyToCartLayer({ particles, onComplete }: FlyToCartLayerProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60] overflow-hidden"
    >
      <AnimatePresence>
        {particles.map((p) => {
          const dx = p.endX - p.startX;
          const dy = p.endY - p.startY;
          return (
            <motion.div
              key={p.id}
              initial={{ x: p.startX - 10, y: p.startY - 10, scale: 1, opacity: 1 }}
              animate={{
                x: [p.startX - 10, p.startX + dx * 0.45, p.endX - 8],
                y: [p.startY - 10, Math.min(p.startY, p.endY) - 48, p.endY - 8],
                scale: [1, 1.15, 0.35],
                opacity: [1, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => onComplete(p.id)}
              className="fixed top-0 left-0 w-5 h-5 rounded-full bg-[#C9A227] border-2 border-[#F7F1E3] shadow-lg shadow-[#0b2217]/30 will-change-transform"
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
