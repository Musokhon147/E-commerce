import { useEffect } from 'react';

interface PageMetaProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  /** Arbitrary JSON-LD object to inject for structured data */
  jsonLd?: Record<string, unknown>;
}

/**
 * Lightweight SEO helper — no dependency required. Updates document.title,
 * meta description, and Open Graph / Twitter meta tags on mount.
 * Also injects JSON-LD structured data when provided (great for product
 * rich results in Google).
 */
export function PageMeta({
  title,
  description,
  image,
  url,
  type = 'website',
  jsonLd,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes('Commerce') ? title : `${title} · Commerce`;
    document.title = fullTitle;

    const tags: Array<[string, string, string]> = [
      ['name', 'description', description ?? ''],
      ['property', 'og:title', fullTitle],
      ['property', 'og:description', description ?? ''],
      ['property', 'og:type', type],
      ['property', 'og:url', url ?? (typeof window !== 'undefined' ? window.location.href : '')],
      ['property', 'og:image', image ?? ''],
      ['property', 'og:site_name', 'Commerce'],
      ['name', 'twitter:card', image ? 'summary_large_image' : 'summary'],
      ['name', 'twitter:title', fullTitle],
      ['name', 'twitter:description', description ?? ''],
      ['name', 'twitter:image', image ?? ''],
    ];

    const created: HTMLElement[] = [];

    for (const [attr, key, value] of tags) {
      if (!value) continue;
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
        created.push(tag);
      }
      tag.setAttribute('content', value);
    }

    // JSON-LD structured data
    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      created.forEach((el) => el.remove());
      script?.remove();
    };
  }, [title, description, image, url, type, jsonLd]);

  return null;
}
