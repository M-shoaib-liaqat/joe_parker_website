import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Star, Shield, ArrowRight, Phone, Clock, MapPin, Award, Image as ImageIcon } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, REVIEWS, GALLERY_IMAGES, getIcon } from '../constants';
import SEO from '../components/SEO';
import { TOWNS, TOWN_ORDER } from '../data/towns';

const Hero = () => (
  <section className="relative flex items-center overflow-hidden bg-brand-deep lg:min-h-[85vh] -mt-16 lg:mt-0 pt-16 lg:pt-0">
    {/* Background */}
    <div className="absolute inset-0 z-0">
      <img
        src="/assets/hero-electrical.jpg"
        width={800}
        height={533}
        className="w-full h-full object-cover opacity-25 brightness-110"
        alt="High-End Architectural Electrical Lighting"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/95 via-brand-deep/85 to-brand-deep/60"></div>
    </div>

    <div className="container mx-auto px-5 relative z-10 pb-10 pt-0 lg:py-20">
      <div className="max-w-6xl mx-auto">

        {/* Mobile: stacked, centered. Desktop: side by side */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* ── TEXT SIDE ── */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-6">

            {/* Headline — targets brand + general intent; "electrical services essex"
                as an exact phrase is reserved for /electrical-services-essex to avoid
                the two pages competing for the same keyword */}
            <h1 className="font-bold text-white leading-[1.1]">
              <span className="block text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-light text-white/80">
                Parker Electrical Solutions
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-black text-white mt-1">
                Trusted Electricians
                <span className="text-brand-orange"> in Essex</span>
              </span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-md leading-relaxed">
              Essex's trusted NICEIC approved electrician for domestic and commercial electrical services. From emergency repairs to complete house rewiring, we deliver safe, reliable solutions across Harlow, Chelmsford, and Greater London.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-3.5 lg:px-7 lg:py-4 rounded-xl font-bold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-brand-orange/30 text-sm sm:text-base lg:text-lg"
              >
                <Phone size={18} />
                {BUSINESS_INFO.phone}
              </a>
              <Link
                to="/gallery"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 lg:px-7 lg:py-4 rounded-xl font-bold flex items-center justify-center gap-2.5 transition-all text-sm sm:text-base lg:text-lg"
              >
                <ImageIcon size={18} /> Our Gallery
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-5 lg:gap-6">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="text-brand-success flex-shrink-0" size={16} />
                <div>
                  <p className="font-semibold text-xs lg:text-sm leading-none">Fully Insured</p>
                  <p className="text-xs text-gray-400 mt-0.5">Public Liability</p>
                </div>
              </div>
              <div className="w-px h-7 bg-white/20"></div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="text-brand-success flex-shrink-0" size={16} />
                <div>
                  <p className="font-semibold text-xs lg:text-sm leading-none">Precision Quality</p>
                  <p className="text-xs text-gray-400 mt-0.5">NICEIC Standards</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── LOGO CARD ── desktop: right column. Mobile: hidden (navbar has it) */}
          <div className="hidden lg:flex flex-shrink-0 items-center justify-center">
            <div className="relative">
              {/* Glow ring behind card */}
              <div className="absolute inset-0 rounded-3xl bg-brand-orange/20 blur-2xl scale-110"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-10 flex items-center justify-center w-72 h-72 xl:w-80 xl:h-80 border border-white/80">
                <img
                  src="/assets/logo/logo.png"
                  width={750}
                  height={750}
                  alt="Parker Electrical Solutions Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
);

const EmergencyBanner = () => (
  <div className="bg-brand-orange py-6 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-white/5 pointer-events-none skew-x-12 translate-x-1/2"></div>
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
      <div className="flex items-center gap-4 text-white">
        <Clock size={48} className="animate-pulse" />
        <div>
          <h3 className="text-2xl font-bold">Electrical Emergency? Available 24/7</h3>
          <p className="text-white/80 font-semibold">Average Response Time: Under 60 Minutes</p>
        </div>
      </div>
      <a
        href={`tel:${BUSINESS_INFO.phone}`}
        className="bg-white text-brand-orange px-8 py-4 rounded-full text-2xl font-black shadow-xl hover:scale-105 hover:bg-brand-light transition-all"
      >
        {BUSINESS_INFO.phone}
      </a>
    </div>
  </div>
);

// Each service card links to the dedicated landing page for that service
// (descriptive anchor text), with the longer guide as a secondary link.
const SERVICE_PAGES: Record<string, { path: string; anchor: string }> = {
  'eicr-certificates': { path: '/eicr-certificate-essex', anchor: 'EICR certificates in Essex' },
  'emergency-electrician': { path: '/emergency-electrician-essex', anchor: '24/7 emergency electrician in Essex' },
  'domestic-electrician': { path: '/electrical-services-essex', anchor: 'Domestic electrical services in Essex' },
  'commercial-electrician': { path: '/electrical-contractors-essex', anchor: 'Commercial electrical contractors in Essex' },
  'ev-charger-installation': { path: '/ev-charging-essex', anchor: 'EV charger installation in Essex' },
  'house-rewiring': { path: '/house-rewire-essex', anchor: 'House rewiring in Essex' },
};

const ServicesSection = () => (
  <section id="services" className="py-24 bg-brand-light scroll-mt-32">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-4xl font-bold text-brand-deep tracking-tight">Our Electrical Services</h2>
        <div className="w-20 h-1 bg-brand-orange mx-auto"></div>
        <p className="text-gray-600 text-lg">
          NICEIC approved electricians for homes, landlords and businesses. Pick a service to see what is included.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((s) => {
          const page = SERVICE_PAGES[s.slug];
          return (
            <div key={s.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all group border border-gray-100 hover:-translate-y-2">
              <div className="bg-brand-light text-brand-electric w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-electric group-hover:text-white transition-all duration-500 shadow-inner">
                {getIcon(s.icon)}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-electric transition-colors">{s.title}</h3>
              <p className="text-gray-600 mb-6 line-clamp-2">
                {s.description}
              </p>
              <Link
                to={page ? page.path : `/service/${s.slug}`}
                className="text-brand-deep font-bold flex items-center gap-2 group-hover:gap-3 transition-all underline decoration-brand-orange/30 decoration-4 underline-offset-4"
              >
                {page ? page.anchor : 'Learn More'} <ArrowRight size={18} />
              </Link>
              {page && (
                <Link to={`/service/${s.slug}`} className="block mt-3 text-sm text-gray-500 hover:text-brand-electric hover:underline">
                  Read our guide: {s.title}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const AreasSection = () => (
  <section id="areas" className="py-20 bg-white scroll-mt-32">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="text-center mb-10 space-y-4">
        <h2 className="text-4xl font-bold text-brand-deep tracking-tight">Areas We Cover</h2>
        <div className="w-20 h-1 bg-brand-orange mx-auto"></div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Based in Harlow, we work across Essex and East London. Find your local electrician below.
        </p>
      </div>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {TOWN_ORDER.map((name) => (
          <li key={name}>
            <Link
              to={TOWNS[name].slug}
              className="flex items-center gap-2 bg-brand-light hover:bg-brand-electric hover:text-white text-brand-deep font-semibold px-4 py-3 rounded-xl border border-gray-100 transition-colors"
            >
              <MapPin size={16} className="shrink-0 text-brand-orange" /> Electrician in {name}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-center mt-8">
        <Link to="/areas" className="text-brand-electric font-semibold hover:underline">See all areas we serve</Link>
      </p>
    </div>
  </section>
);

const GalleryHighlights = () => (
  <section className="py-24">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold text-brand-deep mb-4">Our "Enhanced" Essex Projects</h2>
          <div className="w-20 h-1 bg-brand-orange mb-4"></div>
          <p className="text-gray-600 text-lg">
            A showcase of high-end lighting design, industrial board upgrades, and clean domestic installs.
          </p>
        </div>
        <Link to="/gallery" className="bg-brand-deep text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-electric transition-colors shadow-lg shadow-brand-deep/20">
          View Work Gallery <ArrowRight size={18} />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GALLERY_IMAGES.slice(0, 4).map((img, i) => (
          <div key={i} className="group relative h-[400px] overflow-hidden rounded-3xl shadow-xl border border-gray-100">
            <img
              src={img.url}
              width={768}
              height={1024}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 group-hover:contrast-105 transition-all duration-700"
              alt={img.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0">
              <span className="text-brand-orange text-xs font-bold uppercase tracking-widest mb-1">{img.category}</span>
              <h4 className="text-white font-bold text-xl mb-4">{img.title}</h4>
              <Link to="/gallery" className="text-white text-sm flex items-center gap-2 font-bold group/btn">
                View Detail <Maximize2 size={14} className="group-hover/btn:scale-125 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="py-24 bg-brand-light relative overflow-hidden">
    <div className="absolute -right-20 -top-20 w-96 h-96 bg-brand-electric/5 rounded-full blur-3xl"></div>
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 relative z-10">
          <h2 className="text-4xl font-bold text-brand-deep">The Parker Difference</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Since 2014, Joe Parker has built a team that focuses on clarity and safety. We don't just fix faults; we enhance the environment of your home or business through intelligent electrical solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="bg-brand-success/10 text-brand-success p-3 rounded-xl h-fit">
                <Shield size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">NICEIC Approved</h4>
                <p className="text-sm text-gray-500">Industry standard certification for every project.</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="bg-brand-electric/10 text-brand-electric p-3 rounded-xl h-fit">
                <Star size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Elite Rating</h4>
                <p className="text-sm text-gray-500">Consistent 5-star feedback from Essex locals.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-brand-electric/10 rounded-3xl -rotate-2 -z-10"></div>
          <img
            src="/assets/logo/logo.png"
            width={750}
            height={750}
            loading="lazy"
            className="rounded-3xl shadow-2xl w-full object-cover h-[500px] brightness-105"
            alt="Lead Electrician Joe Parker"
          />
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-brand-deep text-white relative">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-bold tracking-tight uppercase">Verified Client Satisfaction</h2>
        <div className="flex justify-center gap-1 text-brand-orange">
          <Star fill="currentColor" size={24} />
          <Star fill="currentColor" size={24} />
          <Star fill="currentColor" size={24} />
          <Star fill="currentColor" size={24} />
          <Star fill="currentColor" size={24} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.slice(0, 3).map(r => (
          <div key={r.id} className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-electric/10 rounded-bl-full translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform"></div>
            <div className="text-brand-orange mb-4">
              <div className="flex">
                {[...Array(r.stars)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
            </div>
            <p className="text-lg italic mb-6 leading-relaxed relative z-10 font-light">"{r.text}"</p>
            <div className="relative z-10 pt-4 border-t border-white/10">
              <p className="font-bold text-brand-electric">— {r.name}, {r.location}</p>
              <p className="text-sm text-white/50">{r.service}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const faqs = [
    {
      q: "How much does an EICR certificate cost in Essex?",
      a: "The cost of an EICR certificate in Essex depends on the size of the property and the number of circuits it has. We provide a free, no-obligation quote for every property, so you'll always know the exact price before any work is booked."
    },
    {
      q: "Do I need an electrician for a consumer unit replacement?",
      a: "Yes, absolutely. A consumer unit replacement must be carried out by a qualified, competent electrician (such as a NICEIC approved contractor) in order to comply with Part P of the Building Regulations."
    },
    {
      q: "How long does a house rewire take?",
      a: "A full house rewire usually takes between 5 to 10 days depending on the property size, whether it is occupied, and the complexity of the installation."
    },
    {
      q: "Do you provide emergency electrical services?",
      a: "Yes, we provide 24/7 emergency electrical repairs across Essex and London, aiming for a response time of under 60 minutes."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-deep mb-4">Frequently Asked Questions</h2>
          <div className="w-20 h-1 bg-brand-orange mx-auto"></div>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-brand-light p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-brand-deep mb-3">{faq.q}</h3>
              <p className="text-gray-700 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SEOContentBlock = () => (
  <section className="py-24 bg-gray-50 border-t border-gray-200">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="prose prose-lg max-w-none text-gray-700">
        <h2 className="text-3xl font-bold text-brand-deep mb-6">Why Homes and Businesses Choose Parker Electrical</h2>
        <p className="mb-6">
          At Parker Electrical Solutions, we are dedicated to providing a high standard of electrical work. As a fully insured, NICEIC-approved contractor, we bring unparalleled expertise to both domestic households and commercial enterprises. Whether you are dealing with a sudden power outage in Harlow, planning a full house rewire in Chelmsford, or upgrading your commercial distribution boards in Basildon, our team delivers safe, compliant, and cost-effective solutions.
        </p>
        <h3 className="text-2xl font-bold text-brand-deep mb-4 mt-8">A Local, Family-Run Team</h3>
        <p className="mb-6">
          Finding an electrician you can trust is critical. Our family-run business has been operating since 2014, building a reputation for transparency, punctuality, and precision. We don't just "fix faults"—we engineer long-lasting electrical infrastructure. Every project, from a simple socket addition to a complex commercial EICR inspection, is executed with strict adherence to the 18th Edition wiring regulations.
        </p>
        <h3 className="text-2xl font-bold text-brand-deep mb-4 mt-8">Our Process</h3>
        <p className="mb-6">
          1. <strong>Free Consultation:</strong> We start by understanding your specific needs, offering a free, no-obligation quote tailored to your property.<br/>
          2. <strong>Transparent Planning:</strong> For larger projects like house rewires or EV charger installations, we provide a clear timeline and breakdown of materials.<br/>
          3. <strong>Expert Execution:</strong> Our NICEIC electricians complete the work with minimal disruption, ensuring your property remains clean and safe.<br/>
          4. <strong>Certification:</strong> Upon completion, you receive all necessary legal certification (such as EICR or Part P compliance certificates) for your records.
        </p>
        <p className="mb-6">
          We work across the whole of Essex and into East London. If you are looking for an{' '}
          <Link to="/electrician-harlow" className="text-brand-electric font-semibold hover:underline">electrician in Harlow</Link>, where we are based, or an{' '}
          <Link to="/electrician-basildon" className="text-brand-electric font-semibold hover:underline">electrician in Basildon</Link>, our local teams know the housing and the industrial estates. On the coast we cover{' '}
          <Link to="/electrician-southend" className="text-brand-electric font-semibold hover:underline">Southend-on-Sea, Leigh-on-Sea and Westcliff</Link>, where older seaside properties often need rewires and landlord safety checks.
        </p>
        <p>
          See our full range of <Link to="/electrical-services-essex" className="text-brand-electric font-semibold hover:underline">electrical services across Essex</Link>, or if you're a business owner, visit our dedicated page for <Link to="/electrical-contractors-essex" className="text-brand-electric font-semibold hover:underline">commercial electrical contractors in Essex</Link>.
        </p>
      </div>
    </div>
  </section>
);

const HomePage: React.FC = () => {
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": "Parker Electrical Solutions | Electricians in Essex",
        "isPartOf": { "@id": "https://www.parkerelectricalsolutions.uk/#website" },
        "about": { "@id": "https://www.parkerelectricalsolutions.uk/#business" },
        "description": "Professional NICEIC approved electrician serving Essex and London. Domestic & commercial electrical services including rewiring, EICR certificates, emergency repairs, and EV charging installations.",
        "url": "https://www.parkerelectricalsolutions.uk"
      },
      // The business entity (@id #business) lives once, in index.html. Review/AggregateRating markup
      // is intentionally omitted until real Google reviews exist (TODO).
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much does an EICR certificate cost in Essex?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of an EICR certificate in Essex depends on the size of the property and the number of circuits it has. We provide a free, no-obligation quote for every property, so you'll always know the exact price before any work is booked."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need an electrician for a consumer unit replacement?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, absolutely. A consumer unit replacement must be carried out by a qualified, competent electrician (such as a NICEIC approved contractor) in order to comply with Part P of the Building Regulations."
            }
          },
          {
            "@type": "Question",
            "name": "How long does a house rewire take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A full house rewire usually takes between 5 to 10 days depending on the property size, whether it is occupied, and the complexity of the installation."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide emergency electrical services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we provide 24/7 emergency electrical repairs across Essex and London, aiming for a response time of under 60 minutes."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEO
        title="Electricians in Essex | NICEIC Approved | Parker"
        description="NICEIC approved electricians in Essex and East London: rewires, EICR certificates and 24/7 emergency call-outs. Family-run. Call for a free quote."
        keywords="electrician Essex, NICEIC electrician Essex, emergency electrician Essex, electrician Harlow, domestic electrician Harlow, commercial electrician London, EICR certificate Essex, consumer unit replacement Essex, house rewire Essex, landlord electrical certificate Essex, fault finding electrician Essex, electrician Chelmsford, electrician Basildon, electrician Brentwood, electrician East London"
        canonical="/"
        structuredData={homeStructuredData}
      />
      <div className="bg-white">
        <Hero />
        <EmergencyBanner />
        <ServicesSection />
        <AreasSection />
        <GalleryHighlights />
        <WhyChooseUs />
        <Testimonials />
        <FAQSection />
        <SEOContentBlock />
        <section className="py-24 bg-brand-light">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-5xl font-bold text-brand-deep tracking-tighter">Ready for an Enhancement?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              Join hundreds of satisfied clients in Essex and London. Get a free quote today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Link to="/contact" className="bg-brand-deep text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-brand-electric transition-all shadow-xl shadow-brand-deep/20 hover:scale-105">
                 Start Your Quote
               </Link>
               <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-white text-brand-deep border-2 border-brand-deep px-12 py-5 rounded-2xl font-bold text-xl hover:bg-brand-light transition-all hover:scale-105">
                 Call {BUSINESS_INFO.phone}
               </a>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm md:text-base font-semibold text-brand-deep">
              <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={20} /> NICEIC Approved Contractor</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={20} /> Family-run since 2014</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={20} /> Fully Insured</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="text-brand-success" size={20} /> Free no-obligation quote</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Internal icon for gallery link
const Maximize2 = ({ size, className }: { size: number, className: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>
  </svg>
);

export default HomePage;
