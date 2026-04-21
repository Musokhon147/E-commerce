import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * First-paint editorial splash. Hides after ~1 second or when the window
 * emits the load event, whichever comes first.
 */
export function LoadingSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    // Only show on very first navigation (skip SPA route changes)
    return !sessionStorage.getItem('splash-seen');
  });

  useEffect(() => {
    if (!visible) return;
    const minDuration = 650;
    const start = performance.now();
    function hide() {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minDuration - elapsed);
      setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem('splash-seen', '1');
        } catch {}
      }, wait);
    }
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    // Absolute fail-safe
    const t = setTimeout(hide, 1800);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] bg-ink text-white flex items-center justify-center overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="font-display text-5xl tracking-tight">commerce</div>
            <div className="mt-4 flex items-center gap-2 justify-center">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/60">
                Opening the atelier
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
