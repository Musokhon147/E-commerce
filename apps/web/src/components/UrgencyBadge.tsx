import { motion } from 'framer-motion';

interface Props {
  stock: number;
}

/**
 * Shown when stock is low — creates subtle urgency without being pushy.
 * Thresholds: 1 → "Last one"; 2-5 → "Only N left"; else → null.
 */
export function UrgencyBadge({ stock }: Props) {
  if (stock > 5 || stock < 1) return null;
  const label = stock === 1 ? 'Last one' : `Only ${stock} left`;
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400"
    >
      <motion.span
        aria-hidden
        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="h-1.5 w-1.5 rounded-full bg-brand-600"
      />
      {label}
    </motion.span>
  );
}
