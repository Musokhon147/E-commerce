import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/Layout';
import { PageTransition } from './components/PageTransition';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AccountPage } from './pages/AccountPage';
import { WishlistPage } from './pages/WishlistPage';
import { JournalPage } from './pages/JournalPage';
import { StorePage } from './pages/StorePage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage, ShippingPage, ContactPage, GiftCardsPage } from './pages/SupportPages';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const location = useLocation();
  return (
    <ErrorBoundary>
      <Routes location={location}>
        <Route element={<Layout />}>
          <Route
            path="/*"
            element={
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                  <Route path="/shop" element={<PageTransition><ShopPage /></PageTransition>} />
                  <Route path="/product/:slug" element={<PageTransition><ProductPage /></PageTransition>} />
                  <Route path="/cart" element={<PageTransition><CartPage /></PageTransition>} />
                  <Route path="/checkout" element={<PageTransition><CheckoutPage /></PageTransition>} />
                  <Route path="/account" element={<PageTransition><AccountPage /></PageTransition>} />
                  <Route path="/wishlist" element={<PageTransition><WishlistPage /></PageTransition>} />
                  <Route path="/auth/login" element={<PageTransition><LoginPage /></PageTransition>} />
                  <Route path="/auth/register" element={<PageTransition><RegisterPage /></PageTransition>} />

                  {/* Content / support pages */}
                  <Route path="/journal" element={<PageTransition><JournalPage /></PageTransition>} />
                  <Route path="/journal/:slug" element={<PageTransition><JournalPage /></PageTransition>} />
                  <Route path="/atelier" element={<PageTransition><StorePage /></PageTransition>} />
                  <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                  <Route path="/faq" element={<PageTransition><FAQPage /></PageTransition>} />
                  <Route path="/shipping" element={<PageTransition><ShippingPage /></PageTransition>} />
                  <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
                  <Route path="/gift-cards" element={<PageTransition><GiftCardsPage /></PageTransition>} />

                  <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
                </Routes>
              </AnimatePresence>
            }
          />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
