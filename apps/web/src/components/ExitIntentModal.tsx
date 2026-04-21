import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { useToast } from './Toast';

/**
 * Shows once per session when the user moves their cursor toward the top
 * (indicating they're about to close the tab or switch). Offers a 20% off
 * nudge.
 */
export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const push = useToast((s) => s.push);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('exit-intent-shown') === '1') return;

    let armed = false;
    // Arm after 10 seconds so first-time visitors don't get hit immediately
    const arm = setTimeout(() => (armed = true), 10_000);

    function onLeave(e: MouseEvent) {
      if (!armed) return;
      // Fires when the cursor leaves the top of the viewport
      if (e.clientY < 5 && e.relatedTarget === null) {
        setOpen(true);
        try {
          sessionStorage.setItem('exit-intent-shown', '1');
        } catch {}
        document.removeEventListener('mouseout', onLeave);
      }
    }
    document.addEventListener('mouseout', onLeave);

    return () => {
      clearTimeout(arm);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      push({ kind: 'error', message: 'Invalid email' });
      return;
    }
    push({ kind: 'success', message: 'Code sent · check your inbox' });
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[110] bg-ink/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[520px] z-[120] bg-ink text-white rounded-sm shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 h-9 w-9 rounded-full border border-white/20 hover:bg-white hover:text-ink transition-colors flex items-center justify-center"
            >
              <X size={14} />
            </button>
            <div className="p-8 md:p-10">
              <div className="editorial-label text-white/60 mb-4">Before you go</div>
              <h2 className="headline-display text-4xl md:text-5xl leading-[0.95]">
                Take <em className="italic text-brand-400">20%</em> off
                <br />
                your first order.
              </h2>
              <p className="mt-4 text-white/70 text-sm max-w-sm">
                Drop your email — we'll send the code and the occasional letter. No spam, ever.
              </p>
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex items-end gap-2 border-b border-white/30 pb-1.5"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@atelier-nord.com"
                  className="flex-1 bg-transparent text-white placeholder-white/30 focus:outline-none"
                />
                <Magnetic strength={0.25} radius={70}>
                  <button
                    type="submit"
                    className="h-10 w-10 rounded-full bg-brand-500 hover:bg-brand-600 flex items-center justify-center transition-colors hover:rotate-45 duration-500"
                    aria-label="Send code"
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </Magnetic>
              </form>
              <button
                onClick={() => setOpen(false)}
                className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 hover:text-white underline"
              >
                No thanks, I'm good
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
