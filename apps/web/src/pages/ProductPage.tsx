import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Heart, Star, Truck, RotateCcw, Shield, Check } from 'lucide-react';
import { useProduct, useFeaturedProducts } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useRecentlyViewed } from '@/store/recentlyViewed';
import { useCartDrawer } from '@/components/CartDrawer';
import { useToast } from '@/components/Toast';
import { Confetti } from '@/components/Confetti';
import { useSizeGuide } from '@/components/SizeGuideModal';
import { PageMeta } from '@/components/PageMeta';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Reviews } from '@/components/Reviews';
import { RecentlyViewed } from '@/components/RecentlyViewed';
import { UrgencyBadge } from '@/components/UrgencyBadge';
import { ImageZoom } from '@/components/ImageZoom';
import { InlineNewsletter } from '@/components/InlineNewsletter';
import { useEffect as useReactEffect } from 'react';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading } = useProduct(slug);
  const { data: related = [] } = useFeaturedProducts();
  const add = useCart((s) => s.add);
  const openCart = useCartDrawer((s) => s.openDrawer);
  const toggleWish = useWishlist((s) => s.toggle);
  const inWishlist = useWishlist((s) => (product ? s.has(product.id) : false));
  const push = useToast((s) => s.push);
  const [confettiKey, setConfettiKey] = useState(0);
  const openSizeGuide = useSizeGuide((s) => s.openGuide);
  const trackRecentlyViewed = useRecentlyViewed((s) => s.push);

  useReactEffect(() => {
    if (product) trackRecentlyViewed(product.id);
  }, [product, trackRecentlyViewed]);

  // Stock fake: sum inStock variants * a pseudo-random small count for UI demo
  const stockLeft = product
    ? product.variants.filter((v) => v.inStock).length * 2
    : 0;

  const [variantId, setVariantId] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  // Scroll-driven image zoom for hero gallery
  const gRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: gRef, offset: ['start start', 'end start'] });
  const galleryScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  if (isLoading) {
    return (
      <div className="container-page py-24 text-ink-muted">
        <div className="editorial-label">Loading…</div>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="container-page py-24 text-center">
        <div className="editorial-label mb-4">404</div>
        <h2 className="headline-display text-5xl">Piece not found.</h2>
        <Link to="/shop" className="mt-6 inline-block text-brand-600 underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const selectedVariant = product.variants.find((v) => v.id === variantId);

  function handleAdd() {
    const v = selectedVariant ?? product!.variants[0];
    if (!v) return;
    add({ productId: product!.id, variantId: v.id, quantity: 1 });
    setAdded(true);
    setConfettiKey((k) => k + 1);
    push({ kind: 'success', message: 'Added to bag' });
    setTimeout(() => setAdded(false), 1800);
    setTimeout(() => openCart(), 600);
  }

  function handleWishToggle() {
    if (!product) return;
    toggleWish(product.id);
    push({
      kind: inWishlist ? 'info' : 'wishlist',
      message: inWishlist ? 'Removed from wishlist' : 'Saved to wishlist',
    });
  }

  return (
    <div className="bg-surface-alt text-ink">
      <PageMeta
        title={`${product.title} · ${product.brand ?? 'Piece'}`}
        description={product.description}
        image={product.images[0]?.url}
        type="product"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.title,
          description: product.description,
          image: product.images.map((i) => i.url),
          brand: { '@type': 'Brand', name: product.brand ?? 'Commerce' },
          aggregateRating: product.rating
            ? {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviewCount ?? 0,
              }
            : undefined,
          offers: {
            '@type': 'Offer',
            priceCurrency: product.price.currency,
            price: (product.price.amount / 100).toFixed(2),
            availability:
              stockLeft > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
          },
        }}
      />

      {/* Confetti burst on add-to-cart */}
      {confettiKey > 0 && (
        <Confetti key={confettiKey} trigger origin="center" count={80} />
      )}

      {/* ──────── Breadcrumb / chapter ──────── */}
      <div className="container-page pt-8 pb-4 flex items-center justify-between gap-4">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: product.title },
          ]}
        />
        <button
          onClick={() => navigate(-1)}
          className="editorial-label hover:text-ink inline-flex items-center gap-2 whitespace-nowrap"
        >
          ← Back
        </button>
      </div>

      {/* ──────── HERO gallery + info ──────── */}
      <section ref={gRef} className="container-page pb-16 md:pb-24 grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 sticky lg:top-24">
          <motion.div
            style={{ scale: galleryScale }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#eae6df]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={product.images[activeImage]?.url}
                alt={product.images[activeImage]?.alt ?? product.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Fig number */}
            <div className="absolute left-4 top-4 editorial-label text-white mix-blend-difference">
              Fig. {String(activeImage + 1).padStart(2, '0')}
            </div>

            {/* Sale tag */}
            {product.compareAtPrice && (
              <div className="absolute right-4 top-4 bg-brand-500 text-white font-mono text-[10px] tracking-[0.2em] px-3 py-1.5 rounded-full">
                ON SALE
              </div>
            )}
          </motion.div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 aspect-[4/5] rounded-sm overflow-hidden transition-all ${
                    i === activeImage ? 'ring-1 ring-ink' : 'ring-1 ring-transparent opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          {product.brand && (
            <Reveal>
              <div className="editorial-label text-brand-600">{product.brand}</div>
            </Reveal>
          )}
          <Reveal delay={0.08}>
            <h1 className="headline-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] mt-3">
              <AnimatedTitle title={product.title} />
            </h1>
          </Reveal>

          <Reveal delay={0.18}>
            {product.rating !== undefined && (
              <div className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
                <Star size={14} className="fill-brand-500 text-brand-500" />
                <span className="font-mono">{product.rating.toFixed(1)}</span>
                <span className="text-ink-muted">· {product.reviewCount} reviews</span>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y rule-hair py-5">
              <span className="headline-display text-4xl md:text-5xl leading-none">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="font-mono text-sm text-ink-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              {product.compareAtPrice && (
                <span className="ml-auto inline-flex items-center rounded-full bg-brand-500 text-white font-mono text-[10px] tracking-[0.2em] px-2.5 py-1 uppercase">
                  Sale
                </span>
              )}
              <UrgencyBadge stock={stockLeft} />
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-6 text-ink-soft leading-relaxed">{product.description}</p>
          </Reveal>

          {/* Variants */}
          <Reveal delay={0.4}>
            <div className="mt-8">
              <div className="editorial-label mb-3 flex items-center justify-between">
                <span>Size</span>
                <button
                  onClick={openSizeGuide}
                  className="underline decoration-ink-muted/40 hover:decoration-ink hover:text-ink"
                >
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    disabled={!v.inStock}
                    className={`relative h-12 min-w-[52px] px-4 rounded-sm border text-sm font-mono transition-all ${
                      variantId === v.id
                        ? 'border-ink bg-ink text-white'
                        : 'border-surface-border hover:border-ink'
                    } ${!v.inStock ? 'opacity-40 line-through cursor-not-allowed' : ''}`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* CTA */}
          <Reveal delay={0.48}>
            <div className="mt-10 flex gap-3">
              <Magnetic strength={0.2} radius={100} className="flex-1">
                <button
                  onClick={handleAdd}
                  className="group relative inline-flex w-full items-center justify-between rounded-full bg-ink text-white pl-6 pr-2 py-2 overflow-hidden"
                >
                  <span className="text-sm tracking-wide">
                    {added ? 'Added to bag' : 'Add to bag'}
                  </span>
                  <motion.span
                    animate={{ rotate: added ? 0 : 0 }}
                    className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 transition-transform duration-500 group-hover:rotate-45"
                  >
                    <AnimatePresence mode="wait">
                      {added ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                          <Check size={18} />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="arrow"
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ArrowUpRight size={16} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.span>
                </button>
              </Magnetic>
              <button
                onClick={handleWishToggle}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`h-[54px] w-[54px] rounded-full border flex items-center justify-center transition-colors ${
                  inWishlist
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-ink/20 hover:bg-ink hover:text-white'
                }`}
              >
                <motion.span
                  key={String(inWishlist)}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                </motion.span>
              </button>
            </div>
          </Reveal>

          {/* Perks */}
          <Reveal delay={0.56}>
            <ul className="mt-12 grid grid-cols-3 gap-3 text-center border-y rule-hair py-5">
              <li className="flex flex-col items-center gap-2">
                <Truck size={18} className="text-brand-600" />
                <span className="editorial-label">Free over $100</span>
              </li>
              <li className="flex flex-col items-center gap-2 border-x rule-hair">
                <RotateCcw size={18} className="text-brand-600" />
                <span className="editorial-label">30-day returns</span>
              </li>
              <li className="flex flex-col items-center gap-2">
                <Shield size={18} className="text-brand-600" />
                <span className="editorial-label">Lifetime repairs</span>
              </li>
            </ul>
          </Reveal>

          {/* Details accordion */}
          <Reveal delay={0.64}>
            <dl className="mt-10 divide-y rule-hair border-b rule-hair">
              <Detail summary="Fabric & care">
                A considered blend — soft, breathable, built for repeated wear. Cold-wash, line-dry.
              </Detail>
              <Detail summary="Fit & sizing">
                Relaxed through the body, true to size. Model is 6'1" and wears size M.
              </Detail>
              <Detail summary="Shipping & returns">
                Free shipping on orders over $100. 30-day returns, no questions.
              </Detail>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ──────── Editorial story ──────── */}
      <section className="bg-ink text-white py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src={product.images[0]?.url}
            alt=""
            className="h-full w-full object-cover blur-2xl scale-110"
            aria-hidden
          />
        </div>
        <div className="absolute inset-0 bg-ink/60" />
        <div className="container-page relative z-10 grid md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-end">
          <div className="editorial-label text-white/70">Ch. 08.B — On this piece</div>
          <div>
            <h2 className="headline-display text-[clamp(2rem,5vw,4rem)] leading-[0.95] text-white text-balance">
              Crafted in small batches, <em className="text-brand-400">meant to be worn</em>{' '}
              every day.
            </h2>
            <p className="mt-6 text-white/70 max-w-2xl leading-relaxed">
              Part of our considered essentials. Made from natural fibres, dyed in small lots for
              a soft hand feel that only gets better with time.
            </p>
          </div>
        </div>
      </section>

      {/* ──────── Related ──────── */}
      <section className="container-page py-16 md:py-24">
        <Reveal>
          <div className="flex items-baseline justify-between mb-8 border-b rule-hair pb-5">
            <span className="editorial-label">Ch. 08.C — You may also like</span>
            <Link to="/shop" className="editorial-label hover:text-ink inline-flex items-center gap-1">
              View shop <ArrowUpRight size={12} />
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {related
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.08}>
                <Link
                  to={`/product/${p.slug}`}
                  data-cursor="view"
                  className="group block"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#eae6df]">
                    <img
                      src={p.images[0]?.url}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex justify-between items-start gap-2">
                    <div>
                      {p.brand && (
                        <div className="editorial-label text-ink-muted">{p.brand}</div>
                      )}
                      <div className="font-display text-base leading-tight mt-0.5">
                        {p.title}
                      </div>
                    </div>
                    <div className="font-mono text-sm whitespace-nowrap">
                      {formatPrice(p.price)}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
        </div>
      </section>

      {/* Reviews */}
      <Reviews rating={product.rating ?? 4.6} count={product.reviewCount ?? 128} />

      {/* Inline newsletter */}
      <section className="container-page pb-16">
        <InlineNewsletter
          title="Get notified when this restocks."
          tagline="And the occasional letter about new pieces."
        />
      </section>

      {/* Recently viewed */}
      <RecentlyViewed excludeId={product.id} />
    </div>
  );
}

/* ───────── Title word-by-word reveal ───────── */
function AnimatedTitle({ title }: { title: string }) {
  const words = title.split(' ');
  return (
    <span className="block">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] align-baseline">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.08 }}
            className="inline-block"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ───────── Accordion detail row ───────── */
function Detail({ summary, children }: { summary: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-display text-base">{summary}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-ink-muted group-hover:text-ink"
          aria-hidden
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-ink-soft leading-relaxed">{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* keep tree-shaking happy */
export const _unused = { useSpring, useMotionValue };
