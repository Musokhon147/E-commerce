import { useEffect, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';
import type { Money } from '@commerce/types';
import { formatPrice } from '@commerce/utils';

/**
 * Smoothly animates between two money values. Works for any currency
 * because it just swaps the numeric portion before formatting.
 */
export function AnimatedPrice({ money, duration = 0.8 }: { money: Money; duration?: number }) {
  const mv = useMotionValue(money.amount);
  const [display, setDisplay] = useState(money.amount);

  useEffect(() => {
    const controls = animate(mv, money.amount, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [money.amount, mv, duration]);

  return <span>{formatPrice({ amount: display, currency: money.currency })}</span>;
}
