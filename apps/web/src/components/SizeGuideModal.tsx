import { useState } from 'react';
import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface SizeGuideState {
  open: boolean;
  openGuide: () => void;
  closeGuide: () => void;
}

export const useSizeGuide = create<SizeGuideState>((set) => ({
  open: false,
  openGuide: () => set({ open: true }),
  closeGuide: () => set({ open: false }),
}));

type Unit = 'cm' | 'in';

const SIZES = [
  { label: 'XS', chestCm: 86, waistCm: 70, hipCm: 94 },
  { label: 'S', chestCm: 92, waistCm: 76, hipCm: 100 },
  { label: 'M', chestCm: 98, waistCm: 82, hipCm: 106 },
  { label: 'L', chestCm: 104, waistCm: 88, hipCm: 112 },
  { label: 'XL', chestCm: 112, waistCm: 96, hipCm: 120 },
];

function toIn(cm: number) {
  return (cm / 2.54).toFixed(1);
}

export function SizeGuideModal() {
  const open = useSizeGuide((s) => s.open);
  const close = useSizeGuide((s) => s.closeGuide);
  const [unit, setUnit] = useState<Unit>('cm');

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[85] bg-ink/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed inset-x-4 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[560px] md:max-h-[82vh] z-[90] bg-surface-alt rounded-sm shadow-[0_40px_100px_-20px_rgba(0,0,0,0.35)] overflow-y-auto"
          >
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <div className="editorial-label text-brand-600">Ch. 08.D — Fit</div>
                  <h2 className="headline-display text-4xl mt-2">Size guide.</h2>
                </div>
                <button
                  onClick={close}
                  aria-label="Close"
                  className="h-9 w-9 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Unit toggle */}
              <div className="mt-6 inline-flex rounded-full border rule-hair p-0.5">
                {(['cm', 'in'] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] rounded-full transition-colors ${
                      unit === u ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              {/* Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b rule-hair">
                      <th className="text-left py-2.5 font-mono text-[10px] tracking-[0.25em] uppercase text-ink-muted">
                        Size
                      </th>
                      <th className="text-right py-2.5 font-mono text-[10px] tracking-[0.25em] uppercase text-ink-muted">
                        Chest
                      </th>
                      <th className="text-right py-2.5 font-mono text-[10px] tracking-[0.25em] uppercase text-ink-muted">
                        Waist
                      </th>
                      <th className="text-right py-2.5 font-mono text-[10px] tracking-[0.25em] uppercase text-ink-muted">
                        Hip
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZES.map((s) => (
                      <tr key={s.label} className="border-b rule-hair hover:bg-ink/5 transition-colors">
                        <td className="py-3 font-display text-lg">{s.label}</td>
                        <td className="py-3 text-right font-mono">
                          {unit === 'cm' ? s.chestCm : toIn(s.chestCm)}
                        </td>
                        <td className="py-3 text-right font-mono">
                          {unit === 'cm' ? s.waistCm : toIn(s.waistCm)}
                        </td>
                        <td className="py-3 text-right font-mono">
                          {unit === 'cm' ? s.hipCm : toIn(s.hipCm)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* How to measure */}
              <div className="mt-8">
                <div className="editorial-label text-brand-600 mb-3">How to measure</div>
                <ul className="space-y-3 text-sm text-ink-soft">
                  <li>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted mr-2">
                      — 01
                    </span>
                    <strong>Chest —</strong> measure around the fullest part, under the arms, with the tape level.
                  </li>
                  <li>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted mr-2">
                      — 02
                    </span>
                    <strong>Waist —</strong> measure at the narrowest part, typically above the navel.
                  </li>
                  <li>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted mr-2">
                      — 03
                    </span>
                    <strong>Hip —</strong> measure around the fullest part, about 20cm below the waist.
                  </li>
                </ul>
                <p className="mt-5 text-xs text-ink-muted">
                  Our pieces run true to size. Between sizes? Go up for structured, down for stretch.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
