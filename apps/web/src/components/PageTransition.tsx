import { motion, type MotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

/**
 * Wraps a page in a fade + slide-up transition for route changes.
 * Use with <AnimatePresence mode="wait"> in App.tsx routes.
 */
export function PageTransition({
  children,
  ...rest
}: { children: ReactNode } & MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
