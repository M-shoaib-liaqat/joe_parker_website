import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Shield, CheckCircle2, ClipboardList, PhoneCall, Wrench, FileCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import SEO from './SEO';
import NearbyAreas from './NearbyAreas';
import TrustSection from './TrustSection';
import QuickQuoteForm from './QuickQuoteForm';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from './schema';
import { TOWNS, SERVICE_LINKS, TOWN_ADJACENCY } from '../data/towns';
import { DEEP_DIVE } from '../data/townDeepDive';

const waLink = `https://wa.me/${BUSINESS_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi, I found you on your website and need help with...')}`;

interface TownPageProps {
  /** Key into TOWNS, e.g. "Harlow" or "East London" */
  town: string;
}

const STEPS = [
  { Icon: PhoneCall, h: '1. Call or message', p: 'Tell us what is wrong or what you need.' },
  { Icon: ClipboardList, h: '2. Free quote', p: 'A clear, no-obligation quote before any work.' },
  { Icon: Wrench, h: '3. The work', p: 'Done by an NICEIC approved electrician.' },
  { Icon: FileCheck, h: '4. Certification', p: 'Paperwork supplied where the job needs it.' },
];

/**
 * Shared town landing-page template. All unique copy lives in data/towns.ts.
 * (The page shell in App.tsx already provides the <main> landmark.)
 */
const TownPage: React.FC<TownPageProps> = ({ town }) => {
  const t = TOWNS[town];
  if (!t) return null;
  const dd = DEEP_DIVE[town];
  const neighbours = TOWN_ADJACENCY[town] ?? [];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildServiceSchema({
        name: `Electrician in ${t.name}`,
        description: `Domestic and commercial electrical work in ${t.name}: rewiring, EICR testing, consumer unit upgrades, EV chargers and 24/7 emergency call-outs.`,
        path: t.slug,
        areaServed: t.name,
        places: dd?.schemaPlaces,
      }),
      buildBreadcrumbSchema([
        { name: 'Areas We Serve', path: '/areas' },
        { name: `Electrician in ${t.name}`, path: t.slug },
      ]),
      buildFaqSchema(t.faqs),
    ],
  };

  return (
    <>
      <SEO title={t.title} description={t.description} keywords={t.keywords} canonical={t.slug} structuredData={structuredData} />

      <div className="bg-brand-light py-12 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
            <RouterLink to="/" className="hover:underline">Home</RouterLink>
            {' / '}
            <RouterLink to="/areas" className="hover:underline">Areas We Serve</RouterLink>
            {' / '}
            <span className="text-gray-700">Electrician in {t.name}</span>
          </nav>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Hero + above-the-fold CTA */}
            <div className="bg-brand-deep text-white p-8 md:p-10 text-center">
              <h1 className="text-4xl md:text-5xl font-black mb-4">Electrician in {t.name}</h1>
              <p className="text-xl text-brand-orange font-semibold mb-6">{t.strapline}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-lg"
                >
                  <Phone size={20} /> Call Now
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1ebe57] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-lg"
                >
                  <MessageCircle size={20} /> WhatsApp
                </a>
                <RouterLink to="/contact" className="bg-white text-brand-deep hover:bg-gray-100 px-8 py-3 rounded-xl font-bold text-lg">
                  Free Quote
                </RouterLink>
              </div>
            </div>

            <div className="p-6 md:p-10 text-gray-700 leading-relaxed text-lg">
              {t.intro.map((p, i) => (
                <p key={i} className="mb-6">{p}</p>
              ))}

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 my-8">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Shield className="text-brand-orange shrink-0" />
                    <span><strong>NICEIC approved:</strong> work completed to the 18th Edition wiring regulations.</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="text-brand-orange shrink-0" />
                    <span><strong>Covering {t.name}:</strong> {t.postcodes}.</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-orange shrink-0" />
                    <span><strong>Free quote:</strong> no-obligation, before any work is booked.</span>
                  </li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">{t.insightsHeading}</h2>
              {t.insights.map((p, i) => (
                <p key={i} className="mb-6">{p}</p>
              ))}

              {dd && (
                <>
                  <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-4">Common Electrical Jobs in {t.name}</h2>
                  <p className="mb-6">{dd.commonJobsIntro}</p>
                  <div className="space-y-5 mb-10">
                    {dd.commonJobs.map((job) => {
                      const svc = job.service ? SERVICE_LINKS[job.service] : null;
                      return (
                        <div key={job.title}>
                          <h3 className="text-xl font-bold text-brand-deep mb-1">{job.title}</h3>
                          <p className="text-base">
                            {job.text}
                            {svc && (
                              <>
                                {' '}
                                <RouterLink to={svc.path} className="text-brand-electric hover:underline font-semibold">
                                  More on {svc.label} in Essex
                                </RouterLink>
                                .
                              </>
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">Electrical Services We Provide in {t.name}</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {t.jobs.map((job) => {
                  const svc = SERVICE_LINKS[job.service];
                  return (
                    <div key={job.service} className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                      <h3 className="font-bold text-brand-deep mb-2">
                        <RouterLink to={svc.path} className="text-brand-electric hover:underline">
                          {svc.label.charAt(0).toUpperCase() + svc.label.slice(1)} in {t.name}
                        </RouterLink>
                      </h3>
                      <p className="text-base text-gray-600">{job.text}</p>
                    </div>
                  );
                })}
              </div>
              <p className="mb-8 text-base">
                See all our{' '}
                <RouterLink to="/electrical-services-essex" className="text-brand-electric hover:underline">electrical services in Essex</RouterLink>
                {' '}or our{' '}
                <RouterLink to="/electrical-contractors-essex" className="text-brand-electric hover:underline">commercial electrical contractors</RouterLink> page.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">Planning Electrical Work in {t.name}</h2>
              <p className="mb-8">{t.planningNote}</p>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">How It Works</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {STEPS.map(({ Icon, h, p }) => (
                  <div key={h} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-center">
                    <Icon className="mx-auto text-brand-orange mb-2" size={28} />
                    <p className="font-bold text-brand-deep text-sm">{h}</p>
                    <p className="text-sm text-gray-500 mt-1">{p}</p>
                  </div>
                ))}
              </div>

              {dd ? (
                <>
                  <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-4">Areas We Cover in {t.name}</h2>
                  <p className="mb-4">{dd.areasIntro}</p>
                  <p className="mb-6 text-base">
                    <strong>Postcode districts:</strong> {dd.postcodeDistricts.join(', ')}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {dd.neighbourhoods.map((n) => (
                      <li key={n.name} className="text-base">
                        <strong className="text-brand-deep">{n.name}.</strong> {n.note}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl overflow-hidden border border-gray-200 mb-10">
                    <iframe
                      title={`Map of the ${t.name} area we cover`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(dd.mapQuery)}&output=embed`}
                      width="100%"
                      height="340"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-4">Areas We Cover Around {t.name}</h2>
                  <p className="mb-4">We cover all of {t.name} ({t.postcodes}), including:</p>
                  <ul className="grid sm:grid-cols-2 gap-2 list-disc pl-6 mb-10">
                    {t.localAreas.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </>
              )}

              {neighbours.length > 0 && (
                <p className="mb-10 text-base">
                  Working near {t.name}? We also cover{' '}
                  {neighbours.map((n, i) => (
                    <React.Fragment key={n}>
                      {i > 0 && (i === neighbours.length - 1 ? ' and ' : ', ')}
                      <RouterLink to={TOWNS[n].slug} className="text-brand-electric hover:underline font-semibold">
                        electrician services in {n}
                      </RouterLink>
                    </React.Fragment>
                  ))}
                  , and our{' '}
                  <RouterLink to="/electrical-services-essex" className="text-brand-electric hover:underline font-semibold">
                    electrical services across Essex
                  </RouterLink>{' '}
                  are available to anyone in between.
                </p>
              )}

              <div className="bg-brand-light p-6 md:p-8 rounded-3xl border border-gray-100 mb-10">
                <h2 className="text-3xl font-bold text-brand-deep mb-6">Electrician in {t.name}: Your Questions Answered</h2>
                <div className="space-y-5">
                  {t.faqs.map((f) => (
                    <div key={f.q} className="bg-white p-6 rounded-2xl shadow-sm">
                      <h3 className="text-xl font-bold text-brand-deep mb-2">{f.q}</h3>
                      <p className="text-gray-700 text-base">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <TrustSection />

              {/* Bottom CTA */}
              <div className="bg-brand-deep text-white p-8 rounded-2xl text-center shadow-lg">
                <h2 className="text-2xl font-bold mb-3">Need an Electrician in {t.name}?</h2>
                <p className="mb-6 text-white/80">Call, message us on WhatsApp or request a free quote.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-lg"
                  >
                    <Phone size={20} /> Call Now
                  </a>
                  <RouterLink to="/contact" className="bg-white text-brand-deep hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg">
                    Request a Quote
                  </RouterLink>
                </div>
              </div>

              <div className="mt-10">
                <h2 className="text-2xl font-bold text-brand-deep mb-4 text-center">Get a Free Quote in 30 Seconds</h2>
                <QuickQuoteForm defaultProblem="Something Else" />
              </div>

              <div className="mt-10">
                <NearbyAreas current={t.name} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TownPage;
