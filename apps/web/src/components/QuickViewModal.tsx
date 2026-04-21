import { useState } from 'react';
import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useCart } from '@/store/cart';
import { useCartDrawer } from './CartDrawer';
import { useToast } from './Toast';
import { Magnetic } from './Magnetic';

interface QuickViewState {
  productId: string | null;
  open: (id: string) => void;
  close: () => void;
}

export const useQuickView = create<QuickViewState>((set) => ({
  productId: null,
  open: (productId) => set({ productId }),
  close: () => set({ productId: null }),
}));

export function QuickViewModal() {
  const productId = useQuickView((s) => s.productId);
  const close = useQuickView((s) => s.close);
  const addToCart = useCart((s) => s.add);
  const openDrawer = useCartDrawer((s) => s.openDrawer);
  const push = useToast((s) => s.push);

  const product = productId ? products.find((p) => p.id === productId) : null;
  const [variantId, setVariantId] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!product) return;
    const v = product.variants.find((x) => x.id === variantId) ?? product.variants[0];
    if (!v) return;
    addToCart({ productId: product.id, variantId: v.id, quantity: 1 });
    push({ kind: 'success', message: 'Added to bag' });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      close();
      openDrawer();
    }, 700);
  }

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-[85] bg-ink/40 backdrop-blur-sm"
          />
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed inset-x-4 md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 top-10 bottom-10 md:bottom-auto md:w-[min(960px,92vw)] md:max-h-[86vh] z-[90] bg-surface-alt rounded-sm shadow-[0_40px_100px_-20px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col md:flex-row"
          >
            {/* Gallery */}
            <div className="md:w-1/2 relative bg-[#eae6df]">
              <div className="aspect-[4/5] md:h-full overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]?.url}
                    alt={product.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute left-4 top-4 editorial-label text-white mix-blend-difference">
                  Quick view
                </div>
              </div>
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`h-1 rounded-full transition-all ${
                        i === activeImage ? 'w-8 bg-ink' : 'w-4 bg-ink/40 hover:bg-ink/70'
                      }`}
                      aria-label={`Image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
              <div className="flex items-start justify-between">
                <div>
                  {product.brand && (
                    <div className="editorial-label text-brand-600">{product.brand}</div>
                  )}
                </div>
                <button
                  onClick={close}
                  aria-label="Close quick view"
                  className="h-9 w-9 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              <h2 className="headline-display text-3xl md:text-4xl leading-[0.95] mt-2">
                {product.title}
              </h2>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-lg">{formatPrice(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="font-mono text-xs text-ink-muted line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                {product.description}
              </p>

              <div className="mt-6">
                <div className="editorial-label mb-2">Size</div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVariantId(v.id)}
                      disabled={!v.inStock}
                      className={`h-10 min-w-[44px] px-3 rounded-sm border text-sm font-mono transition-all ${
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

              <div className="mt-auto pt-6 flex gap-3">
                <Magnetic strength={0.2} radius={100} className="flex-1">
                  <button
                    onClick={handleAdd}
                    className="group relative inline-flex w-full items-center justify-between rounded-full bg-ink text-white pl-5 pr-1.5 py-1.5 overflow-hidden"
                  >
                    <span className="text-sm">{added ? 'Added' : 'Add to bag'}</span>
                    <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                      {added ? <Check size={16} /> : <ArrowUpRight size={16} />}
                    </span>
                  </button>
                </Magnetic>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={close}
                  className="h-12 px-5 inline-flex items-center rounded-full border border-ink/20 text-sm hover:bg-ink hover:text-white transition-colors"
                >
                  Full details
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
