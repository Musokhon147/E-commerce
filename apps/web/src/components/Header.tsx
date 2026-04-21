import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingBag, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type ReactNode } from 'react';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useCartDrawer } from '@/components/CartDrawer';
import { useSearchOverlay } from '@/components/SearchOverlay';
import { ThemeToggle } from '@/components/ThemeToggle';
import clsx from 'clsx';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=women', label: 'Women' },
  { to: '/shop?category=men', label: 'Men' },
  { to: '/shop?category=accessories', label: 'Accessories' },
];

export function Header() {
  const count = useCart((s) => s.count());
  const wishCount = useWishlist((s) => s.count());
  const openCart = useCartDrawer((s) => s.openDrawer);
  const openSearch = useSearchOverlay((s) => s.openSearch);

  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b bg-surface/90 dark:bg-ink/90 border-surface-border dark:border-white/10">
      <div className="container-page flex items-center h-16 gap-4 md:gap-8">
        <Link to="/" className="text-xl sm:text-2xl font-display tracking-tight">
          commerce
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <NavItem key={n.to} to={n.to} end={n.to === '/'}>
              {n.label}
            </NavItem>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 text-ink-soft dark:text-surface-alt">
          <IconButton onClick={openSearch} label="Search">
            <Search size={20} strokeWidth={1.7} />
          </IconButton>
          <ThemeToggle />
          <Link
            to="/account"
            aria-label="Account"
            className="relative group p-2 text-ink-soft hover:text-brand-600 dark:text-surface-alt dark:hover:text-brand-400 transition-colors"
          >
            <IconHoverBackdrop />
            <motion.span
              whileHover={{ y: -2, scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className="relative block"
            >
              <User size={20} strokeWidth={1.7} />
            </motion.span>
          </Link>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative group p-2 text-ink-soft hover:text-brand-600 dark:text-surface-alt dark:hover:text-brand-400 transition-colors hidden sm:block"
          >
            <IconHoverBackdrop />
            <motion.span
              whileHover={{ scale: 1.18, rotate: [0, -8, 8, 0] }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className="relative block"
            >
              <Heart size={20} strokeWidth={1.7} fill={wishCount > 0 ? 'currentColor' : 'none'} />
            </motion.span>
            <AnimatePresence>
              {wishCount > 0 && (
                <motion.span
                  key={wishCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="absolute top-0.5 right-0.5 bg-brand-600 text-white text-[10px] font-medium rounded-full w-4 h-4 flex items-center justify-center"
                >
                  {wishCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <button
            onClick={openCart}
            aria-label="Open cart"
            className="relative group p-2 text-ink-soft hover:text-brand-600 dark:text-surface-alt dark:hover:text-brand-400 transition-colors"
          >
            <IconHoverBackdrop />
            <motion.span
              whileHover={{ y: -2, rotate: -6, scale: 1.1 }}
              whileTap={{ scale: 0.92, y: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className="relative block"
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
            </motion.span>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="absolute top-0.5 right-0.5 bg-brand-600 text-white text-[10px] font-medium rounded-full w-4 h-4 flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ─── Helpers ─── */

function NavItem({
  to,
  end,
  children,
}: {
  to: string;
  end?: boolean;
  children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        clsx(
          'group relative px-3 py-1.5 rounded-full inline-flex items-center transition-colors',
          isActive ? 'text-brand-600 font-medium' : 'text-ink-soft dark:text-surface-alt hover:text-brand-600 dark:hover:text-brand-400',
        )
      }
    >
      {({ isActive }) => (
        <>
          {/* Hover pill backdrop */}
          <span
            aria-hidden
            className={clsx(
              'absolute inset-0 rounded-full bg-brand-500/10 transition-all duration-300',
              isActive
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100',
            )}
          />
          {/* Spring-animated label */}
          <motion.span
            whileHover={{ y: -2 }}
            whileTap={{ y: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="relative inline-flex items-center"
          >
            {children}
          </motion.span>
          {/* Underline bar — draws in on hover, persists on active */}
          <span
            aria-hidden
            className={clsx(
              'absolute left-3 right-3 bottom-0 h-px origin-left transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isActive
                ? 'bg-brand-600 scale-x-100'
                : 'bg-brand-500 scale-x-0 group-hover:scale-x-100',
            )}
          />
        </>
      )}
    </NavLink>
  );
}

function IconHoverBackdrop() {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.6 }}
      whileHover={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="absolute inset-0.5 rounded-full bg-brand-500/10 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
    />
  );
}

function IconButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="relative group p-2 text-ink-soft hover:text-brand-600 dark:text-surface-alt dark:hover:text-brand-400 transition-colors"
    >
      <IconHoverBackdrop />
      <motion.span
        whileHover={{ scale: 1.15, rotate: 8 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        className="relative block"
      >
        {children}
      </motion.span>
    </button>
  );
}
