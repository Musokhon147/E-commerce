import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowUpRight, X, Plus } from 'lucide-react';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useWishlist } from '@/store/wishlist';
import { useCart } from '@/store/cart';
import { useCartDrawer } from '@/components/CartDrawer';
import { Reveal } from '@/components/Reveal';
import { FashionParticleField } from '@/components/FashionParticleField';
import { Magnetic } from '@/components/Magnetic';
import { TextScramble } from '@/components/TextScramble';
import { useTilt } from '@/components/useTilt';

export function WishlistPage() {
  const { items, remove, clear } = useWishlist();
  const addToCart = useCart((s) => s.add);
  const openCart = useCartDrawer((s) => s.openDrawer);

  const savedProducts = items
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  function handleMoveToCart(productId: string, variantId: string) {
    addToCart({ productId, variantId, quantity: 1 });
    remove(productId);
    setTimeout(() => openCart(), 300);
  }

  return (
    <div className="bg-surface-alt text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f3efe8] grain">
        {/* Wishlist — hearts dominate */}
        <div className="absolute inset-0 opacity-70">
          <FashionParticleField density={30} shapes={['heart', 'sparkle', 'star']} />
        </div>
        <div className="container-page relative z-10 py-16 md:py-24">
          <Reveal>
            <div className="editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" />
              <TextScramble text="Ch. 09 — Saved pieces" speed={0.03} />
            </div>
          </Reveal>

          <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
            <h1 className="headline-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9]">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block overflow-hidden"
              >
                <span className="inline-block">Your wishlist,</span>
              </motion.span>
              <br />
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="inline-block italic text-brand-600"
              >
                quietly kept.
              </motion.span>
            </h1>

            <Reveal delay={0.4}>
              <div className="flex items-center gap-4">
                <div>
                  <div className="editorial-label text-ink-muted">Saved</div>
                  <div className="headline-display text-3xl md:text-4xl leading-none mt-1">
                    {savedProducts.length}
                  </div>
                </div>
                {savedProducts.length > 0 && (
                  <button
                    onClick={clear}
                    className="editorial-label text-ink-muted hover:text-ink underline decoration-ink/30 hover:decoration-ink"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Empty state */}
      {savedProducts.length === 0 ? (
        <section className="container-page py-24 md:py-32 text-center">
          <Reveal>
            <Heart size={40} className="mx-auto text-ink-muted mb-6" />
            <h2 className="headline-display text-4xl md:text-5xl mb-3">
              Nothing <em className="italic text-brand-600">saved</em> yet.
            </h2>
            <p className="text-ink-soft max-w-sm mx-auto">
              Tap the heart on any piece and we'll hold it here for later.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2 group"
            >
              <span className="text-sm">Browse the shop</span>
              <span className="h-9 w-9 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </Reveal>
        </section>
      ) : (
        /* Grid */
        <section className="container-page py-16 md:py-24">
          <Reveal>
            <div className="flex items-baseline justify-between border-b rule-hair pb-5 mb-10">
              <span className="editorial-label">Ch. 09.B — The saved edit</span>
              <span className="editorial-label text-ink-muted">
                {savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
          </Reveal>

          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5">
            <AnimatePresence>
              {savedProducts.map((p, i) => (
                <WishlistCard
                  key={p.id}
                  product={p}
                  index={i}
                  onRemove={() => remove(p.id)}
                  onMoveToCart={() => {
                    const v = p.variants[0];
                    if (v) handleMoveToCart(p.id, v.id);
                  }}
                />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      )}
    </div>
  );
}

/* ───── Wishlist card with 3D tilt ───── */
function WishlistCard({
  product: p,
  index: i,
  onRemove,
  onMoveToCart,
}: {
  product: typeof products[number];
  index: number;
  onRemove: () => void;
  onMoveToCart: () => void;
}) {
  const tilt = useTilt<HTMLLIElement>({ max: 6 });
  return (
    <motion.li
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.06 }}
      style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1000 }}
      className="relative group"
      data-cursor="view"
    >
      <Link to={`/product/${p.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#eae6df]">
          <img
            src={p.images[0]?.url}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover duotone-hover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 editorial-label text-white mix-blend-difference">
            №{String(i + 1).padStart(2, '0')}
          </div>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {p.brand && (
              <div className="editorial-label text-ink-muted truncate">{p.brand}</div>
            )}
            <div className="font-display text-base leading-tight mt-0.5">{p.title}</div>
          </div>
          <div className="font-mono text-sm whitespace-nowrap">{formatPrice(p.price)}</div>
        </div>
      </Link>

      <button
        onClick={onRemove}
        aria-label="Remove from wishlist"
        className="absolute right-3 top-3 h-8 w-8 rounded-full bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-ink hover:text-white"
      >
        <X size={14} />
      </button>

      <Magnetic strength={0.2} radius={80}>
        <button
          onClick={onMoveToCart}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2 border rule-hair rounded-full text-sm hover:bg-ink hover:text-white dark:hover:bg-brand-600 transition-colors"
        >
          <Plus size={14} /> Move to bag
        </button>
      </Magnetic>
    </motion.li>
  );
}
