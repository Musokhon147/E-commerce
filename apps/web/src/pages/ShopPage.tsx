import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from 'framer-motion';
import { ArrowUpRight, ChevronDown, Plus, X } from 'lucide-react';
import { useCategories, useProducts } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import type { ProductFilter, Product } from '@commerce/types';
import { FashionParticleField } from '@/components/FashionParticleField';
import { Reveal } from '@/components/Reveal';
import { useTilt } from '@/components/useTilt';
import { useQuickView } from '@/components/QuickViewModal';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

/* ─────────────────────── Category themes ─────────────────────── */

type SlugKey = 'default' | 'women' | 'men' | 'accessories' | 'shoes';

const THEMES: Record<
  SlugKey,
  {
    chapter: string;
    title: [string, string];
    tagline: string;
    kicker: string;
    image: string;
    mood: 'light' | 'dark';
  }
> = {
  default: {
    chapter: 'Ch. 02 — The Collections',
    title: ['The', 'Collections.'],
    tagline: 'Everything we make — in one place.',
    kicker: 'Index of pieces',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=85',
    mood: 'dark',
  },
  women: {
    chapter: 'Ch. 02.A — Women',
    title: ['Soft', 'power.'],
    tagline: 'Tailoring that moves with you. Knits that travel. Linen that breathes.',
    kicker: 'Women FW/25',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=85',
    mood: 'dark',
  },
  men: {
    chapter: 'Ch. 02.B — Men',
    title: ['Quietly', 'built.'],
    tagline: 'Honest pieces for every day — overshirts, knits, heavyweight tees.',
    kicker: 'Men FW/25',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1800&q=85',
    mood: 'dark',
  },
  accessories: {
    chapter: 'Ch. 02.C — Accessories',
    title: ['Small', 'pleasures.'],
    tagline: 'Full-grain leather, heavyweight twill, solid brass. The finishing touch.',
    kicker: 'Accessories FW/25',
    image: 'https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=1800&q=85',
    mood: 'dark',
  },
  shoes: {
    chapter: 'Ch. 02.D — Shoes',
    title: ['Steady', 'ground.'],
    tagline: 'Built for long walks, late trains, and the occasional sprint.',
    kicker: 'Shoes FW/25',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1800&q=85',
    mood: 'dark',
  },
};

const SORT_OPTIONS: Array<{ value: NonNullable<ProductFilter['sort']> | ''; label: string }> = [
  { value: '', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price — low to high' },
  { value: 'price-desc', label: 'Price — high to low' },
  { value: 'popular', label: 'Most popular' },
];

const GRID_PATTERN = ['tall', 'short', 'short', 'tall', 'wide', 'short', 'tall', 'short', 'short', 'tall', 'short', 'wide'] as const;

/* ─────────────────────── Page ─────────────────────── */

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const { data: categories = [] } = useCategories();

  const categorySlug = params.get('category') ?? '';
  const sort = (params.get('sort') as ProductFilter['sort']) ?? undefined;
  const search = params.get('q') ?? undefined;

  const categoryId = categories.find((c) => c.slug === categorySlug)?.id;
  const { data, isLoading } = useProducts({ categoryId, sort, search });

  const themeKey: SlugKey = (['women', 'men', 'accessories', 'shoes'] as const).includes(
    categorySlug as any,
  )
    ? (categorySlug as SlugKey)
    : 'default';
  const theme = THEMES[themeKey];

  function update(key: string, value: string | undefined) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }

  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title={categorySlug ? `${theme.title.join(' ')} · Shop` : 'Shop'}
        description={theme.tagline}
      />
      <Hero theme={theme} themeKey={themeKey} />
      <CategoryTabs categories={categories} current={categorySlug} onChange={(v) => update('category', v || undefined)} />
      <div className="container-page pt-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            ...(categorySlug
              ? [{ label: categories.find((c) => c.slug === categorySlug)?.name ?? categorySlug }]
              : []),
          ]}
        />
      </div>
      <UtilityBar total={data?.total} isLoading={isLoading} sort={sort ?? ''} onSort={(v) => update('sort', v || undefined)} />
      <Grid products={data?.items ?? []} isLoading={isLoading} />
    </div>
  );
}

/* ─────────────────────── Hero ─────────────────────── */

function Hero({ theme, themeKey }: { theme: (typeof THEMES)[SlugKey]; themeKey: SlugKey }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 50, damping: 22 });
  const sy = useSpring(my, { stiffness: 50, damping: 22 });
  const gx = useTransform(sx, [0, 1], ['25%', '75%']);
  const gy = useTransform(sy, [0, 1], ['25%', '75%']);
  const imgX = useTransform(sx, [0, 1], [-14, 14]);
  const imgY = useTransform(sy, [0, 1], [-14, 14]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-ink text-white grain min-h-[520px] md:min-h-[640px]"
      style={{ height: 'min(72vh, 720px)' }}
    >
      {/* Category-reactive image with crossfade */}
      <AnimatePresence mode="wait">
        <motion.img
          key={themeKey}
          src={theme.image}
          alt=""
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 0.6, scale: 1.05 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ x: imgX, y: imgY }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-ink/80" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-40 opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle at var(--gx) var(--gy), rgba(231,106,58,0.45), transparent 55%)',
          ['--gx' as any]: gx,
          ['--gy' as any]: gy,
        }}
      />
      <FashionParticleField density={35} />

      <div className="container-page relative z-10 flex h-full min-h-[520px] md:min-h-[640px] flex-col justify-between gap-8 py-10">
        {/* Top meta */}
        <div className="flex items-center justify-between">
          <AnimatePresence mode="wait">
            <motion.span
              key={theme.chapter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="editorial-label text-white/80"
            >
              {theme.chapter}
            </motion.span>
          </AnimatePresence>
          <span className="editorial-label text-white/50 hidden md:block">
            Atelier Nord — FW/25
          </span>
        </div>

        {/* Headline */}
        <div className="max-w-[20ch]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={themeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="headline-display text-[clamp(2.75rem,11vw,11rem)] leading-[0.9] text-white"
            >
              <AnimatedHeadlineWord word={theme.title[0]} delay={0} />
              <br />
              <AnimatedHeadlineWord word={theme.title[1]} delay={0.15} italic accent />
            </motion.h1>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.p
              key={theme.tagline}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 max-w-xl text-white/70"
            >
              {theme.tagline}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bottom meta row */}
        <div className="flex items-end justify-between border-t border-white/15 pt-5">
          <AnimatePresence mode="wait">
            <motion.span
              key={theme.kicker}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="editorial-label text-white/70"
            >
              {theme.kicker}
            </motion.span>
          </AnimatePresence>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="editorial-label hidden md:inline-flex items-center gap-2 text-white/70"
          >
            Scroll
            <span className="inline-block h-6 w-px bg-white/30" />
          </motion.span>
        </div>
      </div>
    </section>
  );
}

function AnimatedHeadlineWord({
  word,
  delay = 0,
  italic,
  accent,
}: {
  word: string;
  delay?: number;
  italic?: boolean;
  accent?: boolean;
}) {
  return (
    <span className="inline-block overflow-hidden align-baseline">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        className={`inline-block ${italic ? 'italic' : ''} ${accent ? 'text-brand-400' : ''}`}
      >
        {word}
      </motion.span>
    </span>
  );
}

/* ─────────────────────── Category tabs ─────────────────────── */

function CategoryTabs({
  categories,
  current,
  onChange,
}: {
  categories: Array<{ id: string; slug: string; name: string }>;
  current: string;
  onChange: (slug: string) => void;
}) {
  const all = [{ id: 'all', slug: '', name: 'All' }, ...categories];

  return (
    <div className="sticky top-16 z-20 border-b rule-hair bg-surface-alt/90 backdrop-blur">
      <div className="container-page flex items-center gap-2 py-3 overflow-x-auto">
        {all.map((c) => {
          const active = c.slug === current;
          return (
            <button
              key={c.id}
              onClick={() => onChange(c.slug)}
              className={`group relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
                active ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] opacity-60">
                {c.slug === '' ? '∞' : (categories.findIndex((x) => x.slug === c.slug) + 1).toString().padStart(2, '0')}
              </span>
              <span>{c.name}</span>
              {active && (
                <motion.span
                  layoutId="tab-ring"
                  className="absolute inset-0 rounded-full ring-1 ring-ink/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────── Utility bar (count + sort) ─────────────────────── */

function UtilityBar({
  total,
  isLoading,
  sort,
  onSort,
}: {
  total?: number;
  isLoading: boolean;
  sort: string;
  onSort: (v: string) => void;
}) {
  return (
    <div className="container-page flex flex-col md:flex-row md:items-end md:justify-between gap-4 pt-10 md:pt-16 pb-6 md:pb-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <span className="editorial-label">Results</span>
        <span className="headline-display text-4xl sm:text-5xl md:text-6xl leading-none">
          <AnimatedCount value={isLoading ? 0 : total ?? 0} />
        </span>
        <span className="editorial-label text-ink-muted">pieces</span>
      </div>
      <SortMenu value={sort} onChange={onSort} />
    </div>
  );
}

function AnimatedCount({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [value, mv]);

  return <span>{String(display).padStart(2, '0')}</span>;
}

function SortMenu({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const current = SORT_OPTIONS.find((o) => o.value === value) ?? SORT_OPTIONS[0]!;

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!(e.target as HTMLElement).closest('[data-sort-menu]')) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div className="relative" data-sort-menu>
      <button
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center gap-3 rounded-full border border-ink/20 bg-transparent px-5 py-2.5 text-sm transition-colors hover:border-ink"
      >
        <span className="editorial-label text-ink-muted">Sort</span>
        <span className="text-ink">{current.label}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 z-30 mt-2 w-64 rounded-sm border border-ink/10 bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
          >
            <ul className="py-2">
              {SORT_OPTIONS.map((o) => (
                <li key={o.value}>
                  <button
                    onClick={() => {
                      onChange(o.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-surface-alt ${
                      o.value === value ? 'text-brand-600' : 'text-ink'
                    }`}
                  >
                    <span>{o.label}</span>
                    {o.value === value && <span className="text-brand-600">✦</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────── Asymmetric product grid ─────────────────────── */

function Grid({ products, isLoading }: { products: Product[]; isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="container-page pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px] md:auto-rows-[260px]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-[#eae6df] rounded-sm" />
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <div className="editorial-label mb-6">Empty shelf</div>
        <h3 className="headline-display text-5xl mb-4">No pieces match.</h3>
        <p className="text-ink-soft">Try a different category, or clear your filters.</p>
      </div>
    );
  }

  return (
    <div className="container-page pb-24">
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[240px] md:auto-rows-[280px] gap-3 md:gap-4">
        {products.map((p, i) => {
          const size = GRID_PATTERN[i % GRID_PATTERN.length];
          const spanCls =
            size === 'tall' ? 'row-span-2' : size === 'wide' ? 'md:col-span-2' : '';
          return (
            <Reveal key={p.id} delay={(i % 4) * 0.06} y={30} className={spanCls}>
              <ShopTile product={p} index={i} emphasis={size === 'tall' || size === 'wide'} />
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

function ShopTile({ product, index, emphasis }: { product: Product; index: number; emphasis?: boolean }) {
  const tilt = useTilt<HTMLAnchorElement>({ max: 9 });
  const openQuickView = useQuickView((s) => s.open);
  return (
    <motion.a
      ref={tilt.ref}
      href={`/product/${product.slug}`}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        transformPerspective: 1000,
      }}
      data-cursor="view"
      className="group relative block h-full w-full overflow-hidden rounded-sm bg-[#eae6df]"
    >
      <motion.img
        src={product.images[0]?.url}
        alt={product.title}
        loading="lazy"
        className="h-full w-full object-cover duotone-hover"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
      />
      {/* Dim gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Index badge */}
      <div className="absolute left-3 top-3 editorial-label text-white mix-blend-difference">
        №{String(index + 1).padStart(2, '0')}
      </div>

      {/* Compare-at badge */}
      {product.compareAtPrice && (
        <div className="absolute right-3 top-3 bg-brand-500 text-white text-[10px] font-mono tracking-[0.2em] px-2 py-1 rounded-full">
          SALE
        </div>
      )}

      {/* Info */}
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <div className="translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {product.brand && (
            <div className="editorial-label text-white/70">{product.brand}</div>
          )}
          <div
            className={`font-display leading-tight text-balance ${
              emphasis ? 'text-xl md:text-2xl' : 'text-base md:text-lg'
            }`}
          >
            {product.title}
          </div>
          <div className="mt-1 flex items-center gap-3 font-mono text-xs">
            <span>{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-white/50 line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
        </div>
      </div>

      {/* Quick view */}
      <button
        aria-label="Quick view"
        onClick={(e) => {
          e.preventDefault();
          openQuickView(product.id);
        }}
        className="absolute right-3 bottom-3 h-10 w-10 rounded-full bg-white text-ink flex items-center justify-center opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-brand-500 hover:text-white"
      >
        <Plus size={16} />
      </button>
    </motion.a>
  );
}

// keep lucide import tree-shaking aware
export const _icons = { X, ArrowUpRight };
