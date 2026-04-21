import { motion, type MotionProps, type Variants } from 'framer-motion';
import { type ReactNode } from 'react';

interface RevealProps extends MotionProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'span' | 'li' | 'article';
}

const variants: Variants = {
  hidden: (y: number) => ({ opacity: 0, y, filter: 'blur(6px)' }),
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

/**
 * Scroll-triggered reveal — subtle fade + lift + de-blur.
 * Uses a single IntersectionObserver via framer-motion's whileInView.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
  ...rest
}: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      custom={y}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={variants}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
