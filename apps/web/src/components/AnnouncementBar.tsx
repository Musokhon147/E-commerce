import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Thin top announcement bar — Shop.co style.
 * Dismissable; remembers dismissal for the session.
 */
export function AnnouncementBar() {
  const [open, setOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('announcement-dismissed') !== '1';
  });

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem('announcement-dismissed', '1');
    } catch {}
  }

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          exit={{ height: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-ink text-white overflow-hidden dark:bg-brand-600"
        >
          <div className="container-page flex items-center justify-center gap-3 py-2.5 text-[11px] md:text-xs font-mono tracking-[0.1em] uppercase relative">
            <span>Sign up and get 20% off your first order.</span>
            <Link
              to="/auth/register"
              className="underline decoration-white/40 hover:decoration-white transition-colors"
            >
              Sign Up Now
            </Link>
            <button
              onClick={dismiss}
              aria-label="Dismiss"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
