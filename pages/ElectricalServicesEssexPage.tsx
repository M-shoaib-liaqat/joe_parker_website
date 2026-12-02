import React from 'react';

import { Phone, CheckCircle2, Shield, ClipboardList, PhoneCall, Wrench, FileCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import SEO from '../components/SEO';
import ServiceAreaLinks from '../components/ServiceAreaLinks';
import { Link as RouterLink } from 'react-router-dom';
import { buildBreadcrumbSchema, buildServiceSchema } from '../components/schema';
import QuickCTABanner from '../components/QuickCTABanner';
import TrustSection from '../components/TrustSection';
import LocalProofStrip from '../components/LocalProofStrip';
import QuickQuoteForm from '../components/QuickQuoteForm';

const ElectricalServicesEssexPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceSchema({
        name: 'Electrical Services Essex',
        description: 'Domestic and commercial electrical services across Essex, including rewiring, EICR testing, consumer unit upgrades, EV charging, and emergency call-outs.',
        path: '/electrical-services-essex',
        areaServed: 'Essex',
      }),
      buildBreadcrumbSchema([{ name: 'Electrical Services Essex', path: '/electrical-services-essex' }]),
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What electrical services do you offer in Essex?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer a comprehensive range of electrical services including full house rewires, consumer unit replacements, EICR certificates, EV charger installations, and 24/7 emergency fault finding for both domestic and commercial properties."
            }
          },
          {
            "@type": "Question",
            "name": "Are your electricians in Essex NICEIC approved?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, all our electricians are fully NICEIC approved, ensuring that every job complies with the latest 18th Edition wiring regulations for maximum safety."
            }
          },
          {
            "@type": "Question",
            "name": "How quickly can you respond to an electrical emergency in Essex?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer a 24/7 emergency call-out service across Essex and London. We typically aim to be at your property in under 60 minutes."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide free quotes for electrical work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! We provide free, no-obligation quotes for all electrical projects. Contact us to discuss your requirements and we will give you a transparent price breakdown."
            }
          },
          {
            "@type": "Question",
            "name": "Do you work on both older and new-build properties in Essex?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Essex has everything from Victorian and post-war housing to brand-new developments, and we're experienced with the different wiring standards, fuse board types, and access challenges each brings."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer ongoing maintenance contracts for Essex businesses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we work with a number of Essex businesses on ongoing maintenance contracts covering periodic testing, PAT testing, and emergency lighting checks, so you stay compliant year-round rather than reacting to issues as they come up."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEO
        title="Electrical Services Essex | NICEIC Approved | Parker"
        description="Domestic and commercial electrical services across Essex: rewires, consumer units, EICRs and EV chargers. NICEIC approved. Call for a free quote."
        keywords="electrical services essex, electrician essex, commercial electrical services essex, domestic electrician essex"
        canonical="/electrical-services-essex"
        structuredData={structuredData}
      />
      
      <div className="bg-brand-light py-20 lg:py-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-brand-deep text-white p-10 text-center relative">
              <div className="absolute inset-0 bg-brand-deep/80 z-0"></div>
              <div className="relative z-10">
                <h1 className="text-4xl md:text-5xl font-black mb-4">Electrical Services Essex</h1>
                <p className="text-xl text-brand-orange font-semibold">Your Local NICEIC Approved Electricians</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-10 space-y-8 text-gray-700 leading-relaxed text-lg">
              <QuickCTABanner />
              <p>
                When it comes to finding reliable <strong>electrical services in Essex</strong>, you need a team that combines technical expertise with outstanding customer care. At Parker Electrical Solutions, we pride ourselves on delivering top-tier electrical work for both residential homeowners and commercial businesses throughout the entire county of Essex.
              </p>
              <p>
                Essex is a big, varied county — Victorian terraces in Colchester, 1960s new-town housing in Harlow and Basildon, coastal properties around Southend and Rayleigh, and industrial estates dotted from Grays to Braintree. That variety means no two jobs are quite the same, and it's why we keep every electrician on our team NICEIC-certified across the full range of domestic and commercial work, rather than specialising narrowly.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep">What's Included With Every Job</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-brand-light p-5 rounded-2xl border border-gray-100 text-center">
                  <PhoneCall className="mx-auto text-brand-orange mb-2" size={28} />
                  <p className="font-bold text-brand-deep text-sm">1. Call or Message</p>
                  <p className="text-sm text-gray-500 mt-1">Tell us what's needed — call, WhatsApp, or the quote form.</p>
                </div>
                <div className="bg-brand-light p-5 rounded-2xl border border-gray-100 text-center">
                  <ClipboardList className="mx-auto text-brand-orange mb-2" size={28} />
                  <p className="font-bold text-brand-deep text-sm">2. Free Quote</p>
                  <p className="text-sm text-gray-500 mt-1">A clear, no-obligation quote before any work is booked.</p>
                </div>
                <div className="bg-brand-light p-5 rounded-2xl border border-gray-100 text-center">
                  <Wrench className="mx-auto text-brand-orange mb-2" size={28} />
                  <p className="font-bold text-brand-deep text-sm">3. The Work</p>
                  <p className="text-sm text-gray-500 mt-1">Carried out by a NICEIC-approved electrician, tidily and safely.</p>
                </div>
                <div className="bg-brand-light p-5 rounded-2xl border border-gray-100 text-center">
                  <FileCheck className="mx-auto text-brand-orange mb-2" size={28} />
                  <p className="font-bold text-brand-deep text-sm">4. Certification</p>
                  <p className="text-sm text-gray-500 mt-1">Signed-off paperwork/certificates where the job requires them.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 my-10">
                <div className="bg-brand-light p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-2xl font-bold text-brand-deep mb-3 flex items-center gap-2">
                    <Shield className="text-brand-success" /> Domestic Services
                  </h3>
                  <p className="text-sm">
                    From full house rewires to consumer unit replacements and fault finding, our domestic electricians ensure your home is safe, compliant, and energy-efficient. We handle modern lighting installations, smart home setups, and EV charger installations with minimal disruption to your daily life.
                  </p>
                </div>
                <div className="bg-brand-light p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-2xl font-bold text-brand-deep mb-3 flex items-center gap-2">
                    <Shield className="text-brand-electric" /> Commercial Services
                  </h3>
                  <p className="text-sm">
                    Essex businesses trust us for comprehensive commercial electrical solutions. We provide office fit-outs, heavy-duty industrial installations, three-phase power upgrades, and regular maintenance contracts including EICR landlord certificates and PAT testing to keep your operations running smoothly.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-brand-light rounded-2xl border border-gray-100">
                <h3 className="font-bold text-brand-deep mb-4">Covering Essex Town-by-Town</h3>
                <div className="flex flex-wrap gap-3">
                  <RouterLink to="/electrician-harlow" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Harlow</RouterLink>
                  <RouterLink to="/electrician-chelmsford" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Chelmsford</RouterLink>
                  <RouterLink to="/electrician-basildon" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Basildon</RouterLink>
                  <RouterLink to="/electrician-brentwood" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Brentwood</RouterLink>
                  <RouterLink to="/electrician-southend" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Southend</RouterLink>
                  <RouterLink to="/electrician-colchester" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Colchester</RouterLink>
                  <RouterLink to="/electrician-rayleigh" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Rayleigh</RouterLink>
                  <RouterLink to="/electrician-braintree" className="text-sm font-semibold text-brand-electric bg-white hover:bg-brand-electric hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-100">Braintree</RouterLink>
                  <RouterLink to="/areas" className="text-sm font-semibold text-white bg-brand-orange hover:bg-orange-600 px-4 py-2 rounded-full transition-colors">See All Areas</RouterLink>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-brand-deep">What Essex Housing Means for Your Electrics</h2>
              <p>
                The age and type of a property decides most of what its electrics need. In the county's older towns such as Colchester and Chelmsford, Victorian and Edwardian terraces often have wiring that has been altered many times, with lighting circuits, fuse boards and extensions from different decades. Our{' '}
                <RouterLink to="/electrician-colchester" className="text-brand-electric hover:underline font-semibold">Colchester electricians</RouterLink> and{' '}
                <RouterLink to="/electrician-chelmsford" className="text-brand-electric hover:underline font-semibold">Chelmsford electricians</RouterLink> regularly test installations like these before recommending anything.
              </p>
              <p>
                Harlow and Basildon were built as post-war new towns, so a lot of their homes are now 60 to 70 years old and still partly on original wiring. A fuse box upgrade or rewire is a frequent outcome there. See the pages for an{' '}
                <RouterLink to="/electrician-harlow" className="text-brand-electric hover:underline font-semibold">electrician in Harlow</RouterLink> and an{' '}
                <RouterLink to="/electrician-basildon" className="text-brand-electric hover:underline font-semibold">electrician in Basildon</RouterLink> for what we look for in those estates.
              </p>
              <p>
                Along the coast, from{' '}
                <RouterLink to="/electrician-southend" className="text-brand-electric hover:underline font-semibold">Southend</RouterLink> to{' '}
                <RouterLink to="/electrician-tendring" className="text-brand-electric hover:underline font-semibold">Clacton and the Tendring coast</RouterLink>, salt air and damp affect outdoor fittings and older circuits, and holiday lets and guest houses need regular safety paperwork. In commuter towns like{' '}
                <RouterLink to="/electrician-brentwood" className="text-brand-electric hover:underline font-semibold">Brentwood</RouterLink> and{' '}
                <RouterLink to="/electrician-rayleigh" className="text-brand-electric hover:underline font-semibold">Rayleigh</RouterLink>, owners are more often extending, converting lofts and adding EV chargers. Along the Thames, the industrial sites around{' '}
                <RouterLink to="/electrician-grays" className="text-brand-electric hover:underline font-semibold">Grays</RouterLink> and{' '}
                <RouterLink to="/electrician-tilbury" className="text-brand-electric hover:underline font-semibold">Tilbury</RouterLink> need three-phase supplies and planned testing.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep">Electrical Services We Provide Across Essex</h2>
              <ul className="space-y-3 text-base">
                <li><RouterLink to="/house-rewire-essex" className="text-brand-electric hover:underline font-semibold">House rewiring in Essex</RouterLink>: full and partial rewires for older homes, planned to keep disruption low, with a certificate at the end.</li>
                <li><RouterLink to="/consumer-unit-replacement-essex" className="text-brand-electric hover:underline font-semibold">Consumer unit replacement</RouterLink>: modern RCD-protected fuse boards, tested and certified, often a first step before a kitchen or extension.</li>
                <li><RouterLink to="/eicr-certificate-essex" className="text-brand-electric hover:underline font-semibold">EICR certificates</RouterLink>: electrical safety reports for landlords, buyers and homeowners, with clear notes on anything urgent.</li>
                <li><RouterLink to="/ev-charging-essex" className="text-brand-electric hover:underline font-semibold">EV charger installation</RouterLink>: home and workplace charge points, with a check of your supply and cable route first.</li>
                <li><RouterLink to="/electrical-contractors-essex" className="text-brand-electric hover:underline font-semibold">Commercial electrical contractors</RouterLink>: fit-outs, maintenance contracts, periodic testing and industrial installations for businesses.</li>
                <li><RouterLink to="/emergency-electrician-essex" className="text-brand-electric hover:underline font-semibold">24/7 emergency electrician</RouterLink>: power loss, tripping circuits, burning smells and storm or water damage made safe.</li>
              </ul>

              <h2 className="text-3xl font-bold text-brand-deep">Areas We Cover Across Essex</h2>
              <p>
                We are based in Harlow, in the west of the county, and travel across Essex and into East London. Our coverage includes:
              </p>
              <ul className="space-y-2 text-base">
                <li><strong>West and mid Essex:</strong>{' '}
                  <RouterLink to="/electrician-harlow" className="text-brand-electric hover:underline">Harlow</RouterLink>,{' '}
                  <RouterLink to="/electrician-chelmsford" className="text-brand-electric hover:underline">Chelmsford</RouterLink>,{' '}
                  <RouterLink to="/electrician-brentwood" className="text-brand-electric hover:underline">Brentwood</RouterLink> and{' '}
                  <RouterLink to="/electrician-braintree" className="text-brand-electric hover:underline">Braintree</RouterLink>.
                </li>
                <li><strong>South Essex:</strong>{' '}
                  <RouterLink to="/electrician-basildon" className="text-brand-electric hover:underline">Basildon</RouterLink>,{' '}
                  <RouterLink to="/electrician-southend" className="text-brand-electric hover:underline">Southend-on-Sea</RouterLink>,{' '}
                  <RouterLink to="/electrician-rayleigh" className="text-brand-electric hover:underline">Rayleigh</RouterLink>,{' '}
                  <RouterLink to="/electrician-shoeburyness" className="text-brand-electric hover:underline">Shoeburyness</RouterLink>,{' '}
                  <RouterLink to="/electrician-grays" className="text-brand-electric hover:underline">Grays</RouterLink> and{' '}
                  <RouterLink to="/electrician-tilbury" className="text-brand-electric hover:underline">Tilbury</RouterLink>.
                </li>
                <li><strong>North and east Essex:</strong>{' '}
                  <RouterLink to="/electrician-colchester" className="text-brand-electric hover:underline">Colchester</RouterLink> and{' '}
                  <RouterLink to="/electrician-tendring" className="text-brand-electric hover:underline">the Tendring district</RouterLink>.
                </li>
                <li><strong>East London:</strong>{' '}
                  <RouterLink to="/electrician-east-london" className="text-brand-electric hover:underline">Stratford, Romford and Ilford</RouterLink>.
                </li>
              </ul>
              <div className="rounded-2xl overflow-hidden border border-gray-200">
                <iframe
                  title="Map of the Essex area we cover"
                  src="https://www.google.com/maps?q=Essex%2C%20UK&output=embed"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <h2 className="text-3xl font-bold text-brand-deep">How to Choose an Electrician in Essex</h2>
              <p>
                Whoever you hire, a few simple checks protect you. Ask whether the electrician is registered with a recognised scheme such as NICEIC, ask for a written quote that describes the work, and make sure you will receive the right certificate when the job is finished: an Electrical Installation Certificate for new circuits or a rewire, a Minor Works Certificate for smaller additions, or an EICR for an inspection. Be wary of anyone who cannot explain what they will test and how. You can read more about what each document means on our{' '}
                <RouterLink to="/service/eicr-certificates" className="text-brand-electric hover:underline font-semibold">EICR guide</RouterLink>.
              </p>

              <h2 className="text-3xl font-bold text-brand-deep">Why Choose Our Electrical Services in Essex?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-success shrink-0 mt-1" />
                  <span><strong>NICEIC Approved Contractors:</strong> Our work is strictly regulated and tested to meet the highest national safety standards (18th Edition wiring regulations).</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-success shrink-0 mt-1" />
                  <span><strong>Rapid Emergency Response:</strong> Electrical faults don't wait for business hours. We offer 24/7 emergency call-outs across Essex.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-success shrink-0 mt-1" />
                  <span><strong>Fully Insured & Guaranteed:</strong> Enjoy complete peace of mind knowing that all our electrical services are fully insured and backed by comprehensive guarantees.</span>
                </li>
              </ul>

              <p>
                Whether you're located in Chelmsford, Basildon, Brentwood, Harlow, or anywhere else in the region, our dedicated fleet of electricians is ready to assist. Don't compromise on safety or quality when it comes to your electrical systems. 
              </p>

              {/* FAQ Section */}
              <div className="mt-16 bg-brand-light p-8 rounded-3xl border border-gray-100">
                <h2 className="text-3xl font-bold text-brand-deep mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">What electrical services do you offer in Essex?</h3>
                    <p className="text-gray-700 leading-relaxed">We offer a comprehensive range of electrical services including full house rewires, consumer unit replacements, EICR certificates, EV charger installations, and 24/7 emergency fault finding for both domestic and commercial properties.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">Are your electricians in Essex NICEIC approved?</h3>
                    <p className="text-gray-700 leading-relaxed">Yes, all our electricians are fully NICEIC approved, ensuring that every job complies with the latest 18th Edition wiring regulations for maximum safety.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">How quickly can you respond to an electrical emergency in Essex?</h3>
                    <p className="text-gray-700 leading-relaxed">We offer a 24/7 emergency call-out service across Essex and London. We typically aim to be at your property in under 60 minutes.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">Do you provide free quotes for electrical work?</h3>
                    <p className="text-gray-700 leading-relaxed">Yes! We provide free, no-obligation quotes for all electrical projects. Contact us to discuss your requirements and we will give you a transparent price breakdown.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">Do you work on both older and new-build properties in Essex?</h3>
                    <p className="text-gray-700 leading-relaxed">Yes. Essex has everything from Victorian and post-war housing to brand-new developments, and we're experienced with the different wiring standards, fuse board types, and access challenges each brings.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-brand-deep mb-3">Do you offer ongoing maintenance contracts for Essex businesses?</h3>
                    <p className="text-gray-700 leading-relaxed">Yes, we work with a number of Essex businesses on ongoing maintenance contracts covering periodic testing, PAT testing, and emergency lighting checks, so you stay compliant year-round rather than reacting to issues as they come up.</p>
                  </div>
                </div>
              </div>

              <TrustSection />
              <LocalProofStrip />

              <ServiceAreaLinks service="electrical services" />

              {/* CTA */}
              <div className="bg-brand-deep text-white p-8 rounded-2xl text-center mt-12 shadow-lg">
                <h3 className="text-2xl font-bold mb-4">Ready to upgrade your electrical systems?</h3>
                <p className="mb-8 text-white/80">Contact Parker Electrical Solutions today for a free, no-obligation quote.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <RouterLink to="/contact" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg text-lg">
                    Get Your Free Quote
                  </RouterLink>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-white text-brand-deep hover:bg-gray-100 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-lg">
                    <Phone size={20} /> Call Now
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-white/90">
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> NICEIC Approved</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> Family-run since 2014</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={18} /> Fully Insured</span>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-bold text-brand-deep mb-4 text-center">Get a Free Quote in 30 Seconds</h3>
                <QuickQuoteForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ElectricalServicesEssexPage;
