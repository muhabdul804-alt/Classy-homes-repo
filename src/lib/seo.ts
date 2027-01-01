// SEO metadata engine. All copy here is either taken verbatim from the
// approved content files or is descriptive/neutral. No unverified property
// facts are introduced. Canonical URLs use the configured canonical origin.
// the <meta name="robots"> directive in index.html plus per-route handling
// here controls that.

import { useEffect } from 'react';

const SITE_NAME = 'Classy Homes';
export const PRODUCTION_ORIGIN = typeof window !== 'undefined' ? window.location.origin : 'https://classy-homes-repo.netlify.app';

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Legacy caller compatibility only; indexing is controlled by the functional-route allowlist below. */
  noindex?: boolean;
  /** When true the route stays out of search engines (thank-you, admin). */
  /** Optional page-specific JSON-LD; public pages otherwise receive neutral WebPage data. */
  structuredData?: Record<string, unknown>;
  exactTitle?: boolean;
  canonicalOrigin?: string;
  socialImage?: string;
}

export function usePageMeta(meta: PageMeta): void {
  useEffect(() => {
    const title = meta.exactTitle ? meta.title : `${meta.title} — ${SITE_NAME}`;
    const url = `${meta.canonicalOrigin ?? PRODUCTION_ORIGIN}${meta.path}`;
    const functional = ['/thank-you','/contact/assessment','/contact/assessment/thank-you','/services/buyer-page/thank-you','/404'].includes(meta.path);
    document.title = title;
    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', functional ? 'noindex, nofollow' : 'index, follow');
    setCanonical(url);

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', url);
    // Do not carry a previous route's image into a page with no approved asset.
    document.head.querySelector('meta[property="og:image"]')?.remove();
    document.head.querySelector('meta[name="twitter:image"]')?.remove();
    const socialImage = meta.socialImage ?? (meta.path === '/' ? '/Classy%20homes%20logo.jpeg' : '/buyer%20page%20hero%20pic.jpeg');
    const absoluteSocialImage = new URL(socialImage, meta.canonicalOrigin ?? PRODUCTION_ORIGIN).href;
    setMeta('property', 'og:image', absoluteSocialImage);
    setMeta('name', 'twitter:image', absoluteSocialImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', meta.description);

    const existingLd = document.getElementById('ch-json-ld');
    if (existingLd) existingLd.remove();
    // Functional and draft routes must not emit rich-result data.
    const schema = meta.structuredData ?? (!functional ? {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description: meta.description,
      ...(meta.path === '/' ? { '@type': ['WebPage','WebSite'] } : {}),
    } : undefined);
    if (schema) {
      const script = document.createElement('script');
      script.id = 'ch-json-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [meta.title, meta.description, meta.path, meta.structuredData, meta.exactTitle, meta.canonicalOrigin, meta.socialImage]);
}

// Neutral site-level structured data: organisation identity only. Property
// facts (counts, prices, claims) are NOT placed here — they are unverified
// until launch review, and structured data must never publish them early.
export function organisationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: SITE_NAME,
    telephone: '+2348036005330',
  };
}
