import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, Clock, AlertTriangle, ShieldAlert, Home, Building2, Key } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import SEO from '../components/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '../components/schema';
import { trackEvent } from '../lib/analytics';
import { TOWNS, TOWN_ORDER } from '../data/towns';

const waLink = `https://wa.me/${BUSINESS_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi, I have an electrical emergency...')}`;

const EMERGENCIES = [
  'Total loss of power (when the neighbours still have power)',
  'Consumer unit (fuse box) constantly tripping',
  'Sparking or smoking sockets and switches',
  'Burning or fishy smells from the fuse board or sockets',
  'Flood or water damage affecting electrics',
  'Damaged cables, for example from drilling or DIY accidents',
  'Exposed live wires or scorched fittings',
  'Electric shocks from appliances or fittings',
];

const SAFETY_STEPS = [
  'If anyone is in danger, or there is fire, call 999 first.',
  'If it is safe to reach, switch off at the consumer unit (the main switch), and unplug appliances only if you can do so without touching anything damaged or wet.',
  'Do not touch sparking, scorched or wet electrical equipment, and keep children and pets away.',
  'Never use water on an electrical fire, and do not reset a breaker that keeps tripping.',
  'Call us with a short description of what happened so we can plan the right equipment.',
];

const WHO_FOR = [
  { Icon: Home, h: 'Homeowners', p: 'Power cuts inside the house, tripping circuits, burning smells and storm or water damage to wiring.' },
  { Icon: Key, h: 'Landlords and tenants', p: 'Urgent faults in rented homes, where you need the electrics made safe quickly and the paperwork handled properly.' },
  { Icon: Building2, h: 'Shops and businesses', p: 'Fault finding and make-safe work for shops, offices and units that cannot afford to stay dark.' },
];

const FAQS = [
  {
    q: 'How quickly can an emergency electrician reach me in Essex?',
    a: 'We aim to reach emergency call-outs as fast as we can, and within 60 minutes across most parts of Essex, including Harlow, Chelmsford and Brentwood. Call us and we will give you a realistic arrival time based on where you are.',
  },
  {
    q: 'Do you charge a call-out fee for emergencies?',
    a: 'Yes, we have a standard emergency call-out fee which covers the first hour of fault finding and diagnostic work. We will explain it clearly over the phone before we set off, so there are no surprises.',
  },
  {
    q: 'What counts as an electrical emergency?',
    a: 'Total power loss in your property, sparking outlets, burning smells from the consumer unit, persistent tripping, water damage to electrics or exposed live wires. If you feel unsafe, treat it as an emergency. Our guide on what counts as an electrical emergency has more detail.',
  },
  {
    q: 'Are you available on weekends and bank holidays?',
    a: 'Yes. Our emergency electrical service runs 24 hours a day, 7 days a week, 365 days a year.',
  },
  {
    q: 'What happens if the fault cannot be fixed on the first visit?',
    a: 'Our first priority is making the property safe. If a part has to be ordered, we make the circuit safe and isolate it, explain what remains, and return to complete the permanent repair.',
  },
  {
    q: 'Do you cover emergency call-outs in my town?',
    a: 'We cover Harlow, Chelmsford, Basildon, Brentwood, Southend, Grays, Colchester, Braintree and the rest of Essex, plus East London. See the list of towns below or call to check your postcode.',
  },
];

const EmergencyElectricianEssexPage: React.FC = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildServiceSchema({
        name: '24/7 Emergency Electrician in Essex',
        description:
          'Rapid-response 24/7 emergency electrician serving Essex and East London: power outages, tripping circuits, burning smells and damaged wiring made safe.',
        path: '/emergency-electrician-essex',
        areaServed: ['Essex', ...TOWN_ORDER],
      }),
      buildBreadcrumbSchema([{ name: 'Emergency Electrician Essex', path: '/emergency-electrician-essex' }]),
      buildFaqSchema(FAQS),
    ],
  };

  return (
    <>
      <SEO
        title="Emergency Electrician Essex | 24/7 Call-Out | Parker"
        description="Power cut or electrical emergency in Essex? NICEIC-approved engineers on call 24/7, typically on-site within 60 minutes. Call now for immediate help."
        keywords="emergency electrician essex, 24 hour electrician essex, electrical fault finding essex, out of hours electrician essex"
        canonical="/emergency-electrician-essex"
        structuredData={structuredData}
      />

      <div className="bg-brand-light py-20 lg:py-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-red-500">
            <div className="bg-red-600 text-white p-10 text-center relative">
              <div className="absolute inset-0 bg-red-700/50 z-0"></div>
              <div className="relative z-10">
                <div className="flex justify-center mb-4"><AlertTriangle size={64} className="animate-pulse" /></div>
                <h1 className="text-4xl md:text-5xl font-black mb-4">24/7 Emergency Electrician Essex</h1>
                <p className="text-xl font-semibold">Immediate Response for Electrical Faults & Power Outages</p>
              </div>
            </div>

            <div className="p-10 text-gray-700 leading-relaxed text-lg">
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-center mb-10">
                <h2 className="text-2xl font-bold text-red-600 mb-2">Do you have an electrical emergency right now?</h2>
                <p className="mb-6 text-gray-800">Don't wait. Call us immediately for rapid assistance.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    onClick={() => trackEvent('click_call', { source: 'emergency_hero' })}
                    className="inline-block bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-xl font-bold text-2xl shadow-lg transition-transform hover:scale-105"
                  >
                    Call {BUSINESS_INFO.phone}
                  </a>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_whatsapp', { source: 'emergency_hero' })}
                    className="bg-[#25D366] hover:bg-[#1ebe57] text-white px-8 py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={22} /> WhatsApp
                  </a>
                </div>
              </div>

              <p className="mb-6">
                Electrical emergencies can strike at any time, leaving you in the dark, without heating, or in potential danger. If you are experiencing a severe fault, you need a highly qualified <strong>emergency electrician in Essex</strong> who can reach you quickly and resolve the issue safely. Parker Electrical Solutions provides a dedicated 24-hour emergency response service for domestic homes, rented properties and commercial businesses across the county, working out of Harlow.
              </p>
              <p className="mb-6">
                Our electricians are NICEIC approved and every emergency visit follows the same order: make it safe, find the fault, then repair it or secure it until the permanent fix. For problems that are not urgent, see our{' '}
                <RouterLink to="/electrical-services-essex" className="text-brand-electric hover:underline">full range of electrical services in Essex</RouterLink>.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">Common Electrical Emergencies We Deal With</h2>
              <p className="mb-6">
                Do not attempt to fix severe electrical issues yourself. Our NICEIC approved electricians are trained to handle:
              </p>
              <ul className="grid sm:grid-cols-2 gap-4 mb-10">
                {EMERGENCIES.map((e) => (
                  <li key={e} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <Clock className="text-brand-orange shrink-0" />
                    <span className="font-semibold text-brand-deep">{e}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">What to Do While You Wait</h2>
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 mb-10">
                <div className="flex items-center gap-3 mb-4 text-red-700 font-bold">
                  <ShieldAlert /> Safety first
                </div>
                <ol className="list-decimal pl-6 space-y-3 text-base text-gray-800">
                  {SAFETY_STEPS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="mt-4 text-base">
                  Not sure whether it is a true emergency? Read{' '}
                  <RouterLink to="/service/emergency-electrician" className="text-brand-electric hover:underline">what counts as an electrical emergency</RouterLink>.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">Our Emergency Process</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { h: '1. You call', p: 'We ask a few quick questions to assess the danger and plan the visit.' },
                  { h: '2. We attend', p: 'An electrician is dispatched and gives you an arrival time.' },
                  { h: '3. Make safe', p: 'First priority on arrival: isolate the fault and make the property safe.' },
                  { h: '4. Repair', p: 'Repaired on the spot where possible, or secured with a return visit for the permanent fix.' },
                ].map((step) => (
                  <div key={step.h} className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <p className="font-bold text-brand-deep text-sm mb-1">{step.h}</p>
                    <p className="text-sm text-gray-600">{step.p}</p>
                  </div>
                ))}
              </div>
              <p className="mb-10">
                If a temporary make-safe is needed (for example, while we wait for a specialist part), we secure the system and return to complete the permanent repair. Where the work requires it, you receive the relevant certification. Affected circuits that need more than a quick repair may lead to an{' '}
                <RouterLink to="/eicr-certificate-essex" className="text-brand-electric hover:underline">EICR safety inspection</RouterLink>, a{' '}
                <RouterLink to="/consumer-unit-replacement-essex" className="text-brand-electric hover:underline">consumer unit replacement</RouterLink> or, for older properties, a{' '}
                <RouterLink to="/house-rewire-essex" className="text-brand-electric hover:underline">house rewire</RouterLink>.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-6">Who Our Emergency Service Is For</h2>
              <div className="grid sm:grid-cols-3 gap-4 mb-10">
                {WHO_FOR.map(({ Icon, h, p }) => (
                  <div key={h} className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <Icon className="text-brand-orange mb-2" size={28} />
                    <p className="font-bold text-brand-deep mb-1">{h}</p>
                    <p className="text-sm text-gray-600">{p}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-brand-deep mt-10 mb-4">Emergency Cover Across Essex and East London</h2>
              <p className="mb-4">Find your local team for more on how we work in your area:</p>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-10">
                {TOWN_ORDER.map((name) => (
                  <li key={name}>
                    <RouterLink to={TOWNS[name].slug} className="text-brand-electric hover:underline">
                      Electrician in {name}
                    </RouterLink>
                  </li>
                ))}
              </ul>

              {/* FAQ Section */}
              <div className="bg-brand-light p-8 rounded-3xl border border-gray-100 mb-10">
                <h2 className="text-3xl font-bold text-brand-deep mb-6">Emergency Electrician FAQs</h2>
                <div className="space-y-6">
                  {FAQS.map((f) => (
                    <div key={f.q} className="bg-white p-6 rounded-2xl shadow-sm">
                      <h3 className="text-xl font-bold text-brand-deep mb-3">{f.q}</h3>
                      <p className="text-gray-700">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-brand-deep text-white p-8 rounded-2xl text-center shadow-lg border border-red-500">
                <h2 className="text-2xl font-bold mb-4">We Are Ready to Help</h2>
                <p className="mb-8 text-white/80">Call our 24/7 hotline now to speak directly with an electrician.</p>
                <div className="flex justify-center">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    onClick={() => trackEvent('click_call', { source: 'emergency_bottom' })}
                    className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg text-xl"
                  >
                    <Phone size={24} /> Call {BUSINESS_INFO.phone}
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-white/90">
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> Typically Within 60 Mins</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> 24/7, 365 Days</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> NICEIC Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmergencyElectricianEssexPage;
