import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';

export interface Filters {
  sizes: string[];
  colors: string[];
  minPrice?: number;
  maxPrice?: number;
  inStock: boolean;
}

interface Props {
  value: Filters;
  onChange: (f: Filters) => void;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', '40', '41', '42', '43'];
const COLORS = [
  { name: 'Ink', hex: '#1a1a1a' },
  { name: 'Cream', hex: '#f3efe8' },
  { name: 'Rust', hex: '#b03d18' },
  { name: 'Olive', hex: '#6b7155' },
  { name: 'Stone', hex: '#b8b0a4' },
  { name: 'Navy', hex: '#1e2a3b' },
];

export function FilterPanel({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  const activeCount =
    value.sizes.length +
    value.colors.length +
    (value.inStock ? 1 : 0) +
    (value.minPrice !== undefined || value.maxPrice !== undefined ? 1 : 0);

  function toggleSize(s: string) {
    onChange({
      ...value,
      sizes: value.sizes.includes(s) ? value.sizes.filter((x) => x !== s) : [...value.sizes, s],
    });
  }
  function toggleColor(c: string) {
    onChange({
      ...value,
      colors: value.colors.includes(c) ? value.colors.filter((x) => x !== c) : [...value.colors, c],
    });
  }
  function clearAll() {
    onChange({ sizes: [], colors: [], inStock: false });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm hover:border-ink transition-colors"
      >
        <SlidersHorizontal size={14} />
        <span className="editorial-label text-ink-muted">Filters</span>
        {activeCount > 0 && (
          <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-mono">
            {activeCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[90] w-full sm:w-[420px] bg-surface-alt flex flex-col shadow-[-30px_0_60px_-20px_rgba(0,0,0,0.2)]"
            >
              <header className="flex items-center justify-between px-6 py-5 border-b rule-hair">
                <div>
                  <div className="editorial-label">Ch. 02.E — Filters</div>
                  <h2 className="font-display text-2xl mt-1">
                    {activeCount === 0 ? 'All pieces' : `${activeCount} filter${activeCount === 1 ? '' : 's'}`}
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close filters"
                  className="h-10 w-10 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                {/* Sizes */}
                <section>
                  <div className="editorial-label mb-3 text-brand-600">— 01 Size</div>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        onClick={() => toggleSize(s)}
                        className={`h-10 min-w-[44px] px-3 rounded-sm border text-sm font-mono transition-all ${
                          value.sizes.includes(s)
                            ? 'border-ink bg-ink text-white'
                            : 'border-surface-border hover:border-ink'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Colors */}
                <section>
                  <div className="editorial-label mb-3 text-brand-600">— 02 Color</div>
                  <div className="grid grid-cols-3 gap-2">
                    {COLORS.map((c) => {
                      const active = value.colors.includes(c.name);
                      return (
                        <button
                          key={c.name}
                          onClick={() => toggleColor(c.name)}
                          className={`group relative flex items-center gap-2 rounded-sm border p-2.5 text-left transition-all ${
                            active ? 'border-ink' : 'border-surface-border hover:border-ink'
                          }`}
                        >
                          <span
                            className="h-5 w-5 rounded-full ring-1 ring-ink/10"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-xs">{c.name}</span>
                          {active && (
                            <span className="absolute top-1 right-1 text-brand-600 font-mono text-[10px]">
                              ✦
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Price range */}
                <section>
                  <div className="editorial-label mb-3 text-brand-600">— 03 Price</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Min', key: 'minPrice' as const },
                      { label: 'Max', key: 'maxPrice' as const },
                    ].map((f) => (
                      <div key={f.key}>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted mb-1">
                          {f.label}
                        </div>
                        <input
                          type="number"
                          placeholder="$"
                          value={value[f.key] ?? ''}
                          onChange={(e) =>
                            onChange({
                              ...value,
                              [f.key]: e.target.value ? Number(e.target.value) : undefined,
                            })
                          }
                          className="w-full h-10 px-3 rounded-sm border border-surface-border focus:border-ink focus:outline-none bg-white dark:bg-ink text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </section>

                {/* Availability */}
                <section>
                  <button
                    onClick={() => onChange({ ...value, inStock: !value.inStock })}
                    className="flex items-center gap-3 group"
                  >
                    <span
                      className={`h-5 w-5 rounded-sm border grid place-items-center transition-colors ${
                        value.inStock ? 'border-ink bg-ink' : 'border-ink/40'
                      }`}
                    >
                      {value.inStock && (
                        <span className="text-white text-xs">✓</span>
                      )}
                    </span>
                    <span className="text-sm">In stock only</span>
                  </button>
                </section>
              </div>

              <footer className="border-t rule-hair px-6 py-5 flex items-center gap-3">
                <button
                  onClick={clearAll}
                  className="flex-1 h-11 rounded-full border border-ink/20 text-sm hover:bg-ink hover:text-white transition-colors"
                >
                  Clear all
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 h-11 rounded-full bg-ink text-white text-sm"
                >
                  Apply
                </button>
              </footer>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
