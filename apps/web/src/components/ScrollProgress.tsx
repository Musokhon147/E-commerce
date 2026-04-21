import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin brand-orange progress bar pinned to the top of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-brand-500 origin-left z-[70]"
    />
  );
}
