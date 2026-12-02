// GA4 event helpers.
//
// The base gtag.js snippet is loaded once, in index.html. GA_MEASUREMENT_ID below is
// documentation of that ID only: the tag itself lives in index.html, so there is a
// single place to change it. TODO: if the property ever changes, update the ID in
// index.html (both the script src and the gtag('config', ...) call) and here.
export const GA_MEASUREMENT_ID = 'G-SFZTPJBT5E';

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

export type ConversionEvent = 'phone_click' | 'whatsapp_click' | 'form_submit';

/** Fires a GA4 event tagged with the current page path. Safe during SSR/prerender. */
export function trackEvent(name: ConversionEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  const payload = { page_path: window.location.pathname, ...params };
  if (typeof window.gtag !== 'function') {
    console.debug(`[analytics] ${name}`, payload);
    return;
  }
  window.gtag('event', name, payload);
}

let listening = false;

/**
 * One delegated click listener covers EVERY tel: and WhatsApp link on the site (header,
 * footer, sticky bar, widget, town pages, future links), so no link can be missed.
 * Call once on the client. Does not touch existing page_view tracking.
 */
export function initClickTracking(): void {
  if (listening || typeof document === 'undefined') return;
  listening = true;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const label = (a.textContent || '').trim().slice(0, 60);
      if (href.startsWith('tel:')) {
        trackEvent('phone_click', { link_url: href, link_text: label });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
        trackEvent('whatsapp_click', { link_url: href.split('?')[0], link_text: label });
      }
    },
    true
  );
}
