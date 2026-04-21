import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Cursor } from './Cursor';
import { AnnouncementBar } from './AnnouncementBar';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { SmoothScroll } from './SmoothScroll';
import { Toaster } from './Toast';
import { ScrollProgress } from './ScrollProgress';
import { QuickViewModal } from './QuickViewModal';
import { SizeGuideModal } from './SizeGuideModal';
import { ExitIntentModal } from './ExitIntentModal';
import { LoadingSplash } from './LoadingSplash';
import { Analytics } from './Analytics';
import { useTheme } from '@/store/theme';

export function Layout() {
  const init = useTheme((s) => s.init);
  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <LoadingSplash />
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Analytics />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <SizeGuideModal />
      <ExitIntentModal />
      <Toaster />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="min-h-screen flex flex-col">
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
