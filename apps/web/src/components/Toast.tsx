import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Check, Heart, X, Info } from 'lucide-react';

export type ToastKind = 'success' | 'wishlist' | 'error' | 'info';

interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
  duration: number;
}

interface ToastState {
  items: ToastItem[];
  push: (input: { kind?: ToastKind; message: string; duration?: number }) => void;
  dismiss: (id: number) => void;
}

let idCounter = 0;

export const useToast = create<ToastState>((set) => ({
  items: [],
  push: ({ kind = 'success', message, duration = 2400 }) => {
    const id = ++idCounter;
    set((s) => ({ items: [...s.items, { id, kind, message, duration }] }));
    setTimeout(
      () => set((s) => ({ items: s.items.filter((t) => t.id !== id) })),
      duration,
    );
  },
  dismiss: (id) => set((s) => ({ items: s.items.filter((t) => t.id !== id) })),
}));

const icons: Record<ToastKind, React.ReactNode> = {
  success: <Check size={14} />,
  wishlist: <Heart size={14} fill="currentColor" />,
  error: <X size={14} />,
  info: <Info size={14} />,
};

export function Toaster() {
  const items = useToast((s) => s.items);
  const dismiss = useToast((s) => s.dismiss);

  // Dismiss on ESC
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && items.length) dismiss(items[items.length - 1]!.id);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items, dismiss]);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[95] flex flex-col items-end gap-3">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="status"
            className={`pointer-events-auto flex items-center gap-3 rounded-full border pl-3 pr-4 py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ${
              t.kind === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : t.kind === 'wishlist'
                  ? 'bg-brand-600 text-white border-brand-700'
                  : t.kind === 'info'
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-ink border-ink/10'
            }`}
          >
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                t.kind === 'success'
                  ? 'bg-brand-500 text-white'
                  : 'bg-white/20'
              }`}
            >
              {icons[t.kind]}
            </span>
            <span className="font-mono text-xs tracking-[0.1em] uppercase">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
