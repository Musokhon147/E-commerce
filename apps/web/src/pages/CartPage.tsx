import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Trash2, Plus, Minus, Heart } from 'lucide-react';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { FashionParticleField } from '@/components/FashionParticleField';
import { useToast } from '@/components/Toast';
import { TextScramble } from '@/components/TextScramble';
import { AnimatedPrice } from '@/components/AnimatedPrice';
import { RecentlyViewed } from '@/components/RecentlyViewed';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export function CartPage() {
  const { items, remove, setQuantity } = useCart();
  const toggleWish = useWishlist((s) => s.toggle);
  const push = useToast((s) => s.push);

  const lines = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { item, product, variant, total: variant.price.amount * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => !!x);

  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const currency = lines[0]?.variant.price.currency ?? 'USD';
  const shipping = subtotal >= 10000 ? 0 : 800;
  const total = subtotal + shipping;

  return (
    <div className="bg-surface-alt text-ink min-h-screen">
      <PageMeta title="Your bag" description="Review the pieces in your bag." />
      {/* Hero */}
      <section className="relative overflow-hidden grain bg-[#f3efe8]">
        {/* Cart — shopping bags fit perfectly */}
        <div className="absolute inset-0 opacity-60">
          <FashionParticleField density={28} shapes={['bag', 'sparkle', 'star']} />
        </div>
        <div className="container-page relative z-10 py-14 md:py-20">
          <Reveal>
            <div className="editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" />
              <TextScramble text="Ch. 07 — Your bag" speed={0.03} />
            </div>
          </Reveal>

          <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-6 items-end">
            <h1 className="headline-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9]">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block overflow-hidden"
              >
                <span className="inline-block">Shopping</span>
              </motion.span>{' '}
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="inline-block italic text-brand-600"
              >
                bag.
              </motion.span>
            </h1>

            <Reveal delay={0.4}>
              <div className="text-right">
                <div className="editorial-label text-ink-muted">Items</div>
                <div className="headline-display text-3xl md:text-4xl leading-none mt-1">
                  {lines.length.toString().padStart(2, '0')}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Empty state */}
      {lines.length === 0 ? (
        <section className="container-page py-24 md:py-32 text-center">
          <Reveal>
            <h2 className="headline-display text-5xl md:text-6xl">
              Your bag is <em className="italic text-brand-600">empty.</em>
            </h2>
            <p className="text-ink-soft mt-4 max-w-sm mx-auto">
              Nothing chosen yet. Browse the shop and fill it with pieces you'll actually reach for.
            </p>
            <Magnetic strength={0.25} radius={120} className="inline-block mt-8">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2"
              >
                <span className="text-sm">Browse the shop</span>
                <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </Magnetic>
          </Reveal>
        </section>
      ) : (
        /* Cart body */
        <section className="container-page py-12 md:py-16 grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16">
          {/* Lines */}
          <div>
            <div className="flex items-baseline justify-between border-b rule-hair pb-5 mb-4">
              <span className="editorial-label">The pieces</span>
              <span className="editorial-label text-ink-muted">Qty · Price</span>
            </div>

            <ul className="divide-y rule-hair">
              <AnimatePresence>
                {lines.map(({ item, product, variant, total }, i) => (
                  <motion.li
                    key={variant.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-4 md:gap-6 py-6 group"
                  >
                    {/* Image */}
                    <Link
                      to={`/product/${product.slug}`}
                      data-cursor="view"
                      className="w-24 md:w-32 aspect-[4/5] rounded-sm overflow-hidden bg-[#eae6df] shrink-0"
                    >
                      <img
                        src={product.images[0]?.url}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="font-mono text-[10px] tracking-[0.25em] text-ink-muted uppercase">
                              — {String(i + 1).padStart(2, '0')}
                            </div>
                            {product.brand && (
                              <div className="editorial-label text-brand-600 mt-1">
                                {product.brand}
                              </div>
                            )}
                            <Link
                              to={`/product/${product.slug}`}
                              className="font-display text-xl md:text-2xl leading-tight mt-1 hover:italic transition-all block"
                            >
                              {product.title}
                            </Link>
                            <div className="mt-2 font-mono text-xs text-ink-muted uppercase tracking-[0.2em]">
                              Size · {variant.name}
                            </div>
                          </div>
                          <div className="text-right whitespace-nowrap">
                            <div className="font-mono text-base md:text-lg">
                              {formatPrice({ amount: total, currency: variant.price.currency })}
                            </div>
                            <div className="editorial-label text-ink-muted mt-1">
                              {formatPrice(variant.price)} each
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border rule-hair rounded-full">
                          <button
                            onClick={() => setQuantity(variant.id, Math.max(0, item.quantity - 1))}
                            className="h-9 w-9 flex items-center justify-center hover:text-brand-600"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => setQuantity(variant.id, item.quantity + 1)}
                            className="h-9 w-9 flex items-center justify-center hover:text-brand-600"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => {
                              toggleWish(product.id);
                              remove(variant.id);
                              push({ kind: 'wishlist', message: 'Saved for later' });
                            }}
                            className="editorial-label hover:text-ink inline-flex items-center gap-2"
                          >
                            <Heart size={12} /> Save for later
                          </button>
                          <button
                            onClick={() => remove(variant.id)}
                            className="editorial-label text-ink-muted hover:text-ink inline-flex items-center gap-1"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          {/* Summary — sticky */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-sm border rule-hair p-6 md:p-7">
              <div className="editorial-label mb-4 flex items-center gap-3">
                <span className="h-px w-6 bg-ink/50" /> Ch. 07.B — Summary
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="font-mono">{formatPrice({ amount: subtotal, currency })}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Shipping</dt>
                  <dd className="font-mono">
                    {shipping === 0 ? (
                      <span className="text-brand-600">Free</span>
                    ) : (
                      formatPrice({ amount: shipping, currency })
                    )}
                  </dd>
                </div>
                <div className="flex justify-between text-ink-muted text-xs">
                  <dt>Tax</dt>
                  <dd>Calculated at checkout</dd>
                </div>
              </dl>

              <div className="border-t rule-hair mt-5 pt-5 flex items-baseline justify-between">
                <div>
                  <div className="editorial-label text-ink-muted">Total</div>
                  <div className="headline-display text-4xl md:text-5xl leading-none mt-1">
                    <AnimatedPrice money={{ amount: total, currency }} />
                  </div>
                </div>
              </div>

              {/* Progress bar to free shipping */}
              {subtotal < 10000 && (
                <div className="mt-6">
                  <div className="flex items-baseline justify-between mb-2 editorial-label">
                    <span className="text-ink-muted">Free shipping at $100</span>
                    <span className="text-brand-600 font-mono">
                      {formatPrice({ amount: 10000 - subtotal, currency })} to go
                    </span>
                  </div>
                  <div className="h-0.5 bg-ink/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: Math.min(1, subtotal / 10000) }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full origin-left bg-brand-500"
                    />
                  </div>
                </div>
              )}

              <div className="mt-6">
                <Magnetic strength={0.22} radius={120}>
                  <Link
                    to="/checkout"
                    className="group relative inline-flex w-full items-center justify-between rounded-full bg-ink text-white pl-6 pr-2 py-2 overflow-hidden"
                  >
                    <span className="text-sm tracking-wide">Proceed to checkout</span>
                    <span className="h-11 w-11 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                    <span className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-700 to-brand-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </Link>
                </Magnetic>
              </div>

              <Link
                to="/shop"
                className="mt-4 editorial-label text-ink-muted hover:text-ink inline-flex items-center gap-2"
              >
                ← Continue shopping
              </Link>
            </div>

            {/* Perks strip */}
            <ul className="mt-6 grid grid-cols-3 gap-3 text-center">
              <li className="editorial-label text-ink-muted">
                <div className="mb-1 text-brand-600 text-lg">✦</div>
                Free returns
              </li>
              <li className="editorial-label text-ink-muted">
                <div className="mb-1 text-brand-600 text-lg">✦</div>
                Secure checkout
              </li>
              <li className="editorial-label text-ink-muted">
                <div className="mb-1 text-brand-600 text-lg">✦</div>
                Lifetime repairs
              </li>
            </ul>
          </aside>
        </section>
      )}
      <RecentlyViewed title="You were looking at" />
    </div>
  );
}
