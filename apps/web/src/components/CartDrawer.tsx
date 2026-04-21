import { create } from 'zustand';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Trash2 } from 'lucide-react';
import { products } from '@commerce/api-client';
import { formatPrice } from '@commerce/utils';
import { useCart } from '@/store/cart';

interface DrawerState {
  open: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggle: () => void;
}

export const useCartDrawer = create<DrawerState>((set) => ({
  open: false,
  openDrawer: () => set({ open: true }),
  closeDrawer: () => set({ open: false }),
  toggle: () => set((s) => ({ open: !s.open })),
}));

export function CartDrawer() {
  const open = useCartDrawer((s) => s.open);
  const close = useCartDrawer((s) => s.closeDrawer);
  const { items, remove, setQuantity } = useCart();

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
            className="fixed inset-0 z-[80] bg-ink/30 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full sm:w-[440px] bg-surface-alt flex flex-col shadow-[-40px_0_80px_-20px_rgba(0,0,0,0.15)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b rule-hair">
              <div>
                <div className="editorial-label">Ch. 07 — Your bag</div>
                <h2 className="font-display text-2xl mt-1">
                  {lines.length === 0 ? 'Empty' : `${lines.length} piece${lines.length === 1 ? '' : 's'}`}
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close cart"
                className="h-10 w-10 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            {lines.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
                <h3 className="font-display text-3xl">Nothing here yet.</h3>
                <p className="text-ink-soft mt-2 max-w-xs">
                  Browse the shop and we'll save anything you love right here.
                </p>
                <Link
                  to="/shop"
                  onClick={close}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-white pl-6 pr-2 py-2"
                >
                  <span className="text-sm">Go shopping</span>
                  <span className="h-9 w-9 rounded-full bg-brand-500 flex items-center justify-center">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            ) : (
              <ul className="flex-1 overflow-y-auto divide-y rule-hair px-6">
                {lines.map(({ item, product, variant, total }) => (
                  <li key={variant.id} className="flex gap-4 py-5">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={close}
                      className="w-20 aspect-[4/5] rounded-sm overflow-hidden bg-[#eae6df] shrink-0"
                    >
                      <img
                        src={product.images[0]?.url}
                        alt={product.title}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={close}
                            className="font-display text-base leading-tight hover:underline block truncate"
                          >
                            {product.title}
                          </Link>
                          <div className="editorial-label text-ink-muted mt-1">{variant.name}</div>
                        </div>
                        <div className="font-mono text-sm whitespace-nowrap">
                          {formatPrice({ amount: total, currency: variant.price.currency })}
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border rule-hair rounded-full">
                          <button
                            onClick={() => setQuantity(variant.id, Math.max(0, item.quantity - 1))}
                            className="w-8 h-8 hover:text-brand-600"
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs font-mono">{item.quantity}</span>
                          <button
                            onClick={() => setQuantity(variant.id, item.quantity + 1)}
                            className="w-8 h-8 hover:text-brand-600"
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => remove(variant.id)}
                          className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink"
                        >
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Footer */}
            {lines.length > 0 && (
              <div className="border-t rule-hair px-6 py-5 bg-white">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-ink-soft">Subtotal</span>
                  <span className="font-mono">{formatPrice({ amount: subtotal, currency })}</span>
                </div>
                <div className="text-[11px] text-ink-muted mb-4">
                  Shipping & taxes calculated at checkout.
                </div>
                <Link
                  to="/checkout"
                  onClick={close}
                  className="group relative inline-flex w-full items-center justify-between rounded-full bg-ink text-white pl-6 pr-2 py-2 overflow-hidden"
                >
                  <span className="text-sm tracking-wide">Checkout</span>
                  <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
