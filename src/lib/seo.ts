import { useEffect } from 'react';
import { SITE_URL } from '../data/hotelData';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  breadcrumbName?: string;
}

function setMeta(selector: string, attribute: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

export function usePageMeta({ title, description, path, breadcrumbName }: PageMetaOptions) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.replace(/\/$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);

    // BreadcrumbList JSON-LD updated per route
    const existing = document.getElementById('breadcrumb-ld');
    if (existing) existing.remove();

    if (cleanPath !== '/' && breadcrumbName) {
      const script = document.createElement('script');
      script.id = 'breadcrumb-ld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: canonicalUrl,
          },
        ],
      });
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById('breadcrumb-ld');
      if (node) node.remove();
    };
  }, [title, description, path, breadcrumbName]);
}
