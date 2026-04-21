import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useRecentlyViewed } from '@/store/recentlyViewed';
import { Reveal } from './Reveal';

export function RecentlyViewed({ excludeId, title = 'Recently viewed' }: { excludeId?: string; title?: string }) {
  const ids = useRecentlyViewed((s) => s.ids);
  const items = ids
    .filter((id) => id !== excludeId)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="container-page py-16 md:py-20">
      <Reveal>
        <div className="flex items-baseline justify-between border-b rule-hair pb-5 mb-8">
          <span className="editorial-label">Ch. 99 — {title}</span>
          <span className="editorial-label text-ink-muted">
            {items.length} {items.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.06}>
            <Link to={`/product/${p.slug}`} data-cursor="view" className="group block">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#eae6df]">
                <motion.img
                  src={p.images[0]?.url}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover duotone-hover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {p.brand && <div className="editorial-label text-ink-muted truncate">{p.brand}</div>}
                  <div className="font-display text-base leading-tight mt-0.5 truncate">{p.title}</div>
                </div>
                <div className="font-mono text-sm whitespace-nowrap">{formatPrice(p.price)}</div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
