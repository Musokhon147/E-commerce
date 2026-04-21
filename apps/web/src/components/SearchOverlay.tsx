import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon, ArrowUpRight } from 'lucide-react';
import { useProducts, useCategories } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';

interface SearchState {
  open: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggle: () => void;
}

export const useSearchOverlay = create<SearchState>((set) => ({
  open: false,
  openSearch: () => set({ open: true }),
  closeSearch: () => set({ open: false }),
  toggle: () => set((s) => ({ open: !s.open })),
}));

export function SearchOverlay() {
  const open = useSearchOverlay((s) => s.open);
  const close = useSearchOverlay((s) => s.closeSearch);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  const { data: categories = [] } = useCategories();
  const { data, isLoading } = useProducts({ search: query || undefined, pageSize: 6 });

  // Focus input when opened, close on ESC
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  // Clear query when closed
  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const suggestions = ['Linen overshirt', 'Merino knit', 'Runner trainer', 'Leather card holder'];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 34 }}
            className="fixed top-0 left-0 right-0 z-[90] bg-surface-alt shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]"
          >
            {/* Top row */}
            <div className="container-page py-6 flex items-center gap-4 border-b rule-hair">
              <SearchIcon size={22} className="text-ink-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="What are you looking for?"
                className="flex-1 bg-transparent text-2xl md:text-3xl font-display placeholder-ink-muted/70 focus:outline-none"
              />
              <button
                onClick={close}
                aria-label="Close search"
                className="editorial-label hover:text-ink inline-flex items-center gap-2"
              >
                ESC <X size={14} />
              </button>
            </div>

            {/* Body */}
            <div className="container-page py-8 md:py-12 grid md:grid-cols-[220px_1fr] gap-10 max-h-[70vh] overflow-y-auto">
              {/* Categories / suggestions rail */}
              <aside className="space-y-8">
                <div>
                  <div className="editorial-label mb-4">Categories</div>
                  <ul className="space-y-2.5">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Link
                          to={`/shop?category=${c.slug}`}
                          onClick={close}
                          className="group inline-flex items-center gap-2 font-display text-lg hover:text-brand-600 transition-colors"
                        >
                          {c.name}
                          <ArrowUpRight
                            size={14}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="editorial-label mb-4">Try searching</div>
                  <ul className="space-y-2">
                    {suggestions.map((s) => (
                      <li key={s}>
                        <button
                          onClick={() => setQuery(s)}
                          className="text-sm text-ink-soft hover:text-ink text-left"
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              {/* Results */}
              <section>
                <div className="editorial-label mb-4 flex items-center justify-between">
                  <span>
                    {query ? `Results for "${query}"` : 'Popular right now'}
                  </span>
                  {data && <span className="text-ink-muted">{data.total} pieces</span>}
                </div>

                {isLoading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-[4/5] bg-[#eae6df] animate-pulse rounded-sm"
                      />
                    ))}
                  </div>
                ) : data && data.items.length === 0 ? (
                  <div className="py-16 text-center">
                    <h3 className="font-display text-3xl">No matches.</h3>
                    <p className="text-ink-soft mt-2">Try a different word or browse categories.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {data?.items.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={close}
                        className="group block"
                        data-cursor="view"
                      >
                        <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#eae6df]">
                          <img
                            src={p.images[0]?.url}
                            alt={p.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="mt-2 flex justify-between gap-2 text-sm">
                          <span className="font-display truncate">{p.title}</span>
                          <span className="font-mono text-xs whitespace-nowrap">
                            {formatPrice(p.price)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
