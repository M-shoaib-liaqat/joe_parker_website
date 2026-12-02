// GA4 event helpers. The base gtag.js snippet (property G-SFZTPJBT5E) is loaded
// once, in index.html, so every page gets page views. This module only sends the
// custom conversion events on top of it — it does not inject a second tag.
declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

export type ConversionEvent = 'click_call' | 'click_whatsapp' | 'form_submit';

/** Fires a GA4 event tagged with the current page path. Safe during SSR/prerender. */
export function trackEvent(name: ConversionEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') {
    console.debug(`[analytics] ${name}`, { page_path: window.location.pathname, ...params });
    return;
  }
  window.gtag('event', name, { page_path: window.location.pathname, ...params });
}
