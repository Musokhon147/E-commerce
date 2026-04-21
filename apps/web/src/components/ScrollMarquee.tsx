import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ScrollMarqueeProps {
  text: string;
  /** Velocity scaling — higher = scrolls faster */
  speed?: number;
  baseVelocity?: number;
  className?: string;
}

/**
 * Scroll-reactive giant marquee headline.
 * The text translates horizontally based on vertical scroll position.
 * Faster scroll = faster translation.
 */
export function ScrollMarquee({
  text,
  speed = 0.35,
  className = '',
}: ScrollMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Maps full vertical traversal to -40% horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ['10%', `-${speed * 100}%`]);
  const smooth = useSpring(x, { stiffness: 70, damping: 20, mass: 0.5 });

  // Duplicate the text enough times so it always overflows viewport
  const duplicated = Array.from({ length: 6 }, () => text);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ x: smooth }} className="flex gap-8 whitespace-nowrap">
        {duplicated.map((t, i) => (
          <span
            key={i}
            className="headline-display text-[clamp(4rem,14vw,13rem)] leading-none shrink-0"
          >
            {t} <span className="text-brand-500">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
