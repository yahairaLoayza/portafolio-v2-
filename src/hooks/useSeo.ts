import { useEffect } from 'react';

const siteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '');

function setMeta(selector: string, attribute: string, value: string) {
  const node = document.head.querySelector<HTMLMetaElement>(selector);
  if (node) node.setAttribute(attribute, value);
}

export function useSeo(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const url = `${siteUrl}${path}`;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', url);
  }, [title, description, path]);
}
