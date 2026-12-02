export const SITE_URL = 'https://www.parkerelectricalsolutions.uk';
/** The single sitewide business entity (defined once in index.html). Page-level nodes reference this @id. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Builds a schema.org FAQPage node from plain question/answer pairs. */
export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** A single crumb in a breadcrumb trail. `path` is site-relative, e.g. "/electrician-harlow". */
export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Builds a schema.org BreadcrumbList node. "Home" is always the first item —
 * callers only need to supply the trail after it.
 */
export function buildBreadcrumbSchema(trail: BreadcrumbItem[]) {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

/**
 * Builds a schema.org Service node for a location/service landing page.
 * `areaServed` accepts a single town or a list for pages covering more than one.
 */
export function buildServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  areaServed: string | string[];
  /** Neighbourhoods/villages inside the area served, emitted as Place nodes */
  places?: string[];
}) {
  return {
    '@type': 'Service',
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: [
      ...(Array.isArray(opts.areaServed) ? opts.areaServed : [opts.areaServed]).map((name) => ({ '@type': 'City', name })),
      ...(opts.places ?? []).map((name) => ({ '@type': 'Place', name })),
    ],
  };
}
