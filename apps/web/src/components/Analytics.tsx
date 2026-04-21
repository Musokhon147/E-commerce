import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Analytics stub — dispatches page-view events to a generic global handler
 * that can be wired to GA4, Plausible, Fathom, PostHog, etc.
 *
 * To wire up later, in index.html or main.tsx:
 *   window.analytics = { track: (name, props) => gtag('event', name, props) };
 */
declare global {
  interface Window {
    analytics?: {
      track?: (name: string, props?: Record<string, unknown>) => void;
    };
  }
}

export function Analytics() {
  const location = useLocation();
  useEffect(() => {
    window.analytics?.track?.('pageview', {
      path: location.pathname,
      search: location.search,
      referrer: document.referrer,
      timestamp: Date.now(),
    });
  }, [location.pathname, location.search]);
  return null;
}

export function trackEvent(name: string, props?: Record<string, unknown>) {
  window.analytics?.track?.(name, props);
}
