/**
 * Single source of truth for the 13 town landing pages.
 * Every town has its own copy — do not copy/paste text between towns.
 * No pricing, no invented jobs/addresses/reviews. Housing/area descriptions are
 * general local context, not claims about specific past jobs.
 */

export type ServiceKey = 'emergency' | 'rewire' | 'eicr' | 'consumerUnit' | 'ev' | 'contractors';

export const SERVICE_LINKS: Record<ServiceKey, { path: string; label: string }> = {
  emergency: { path: '/emergency-electrician-essex', label: 'emergency electrician' },
  rewire: { path: '/house-rewire-essex', label: 'house rewiring' },
  eicr: { path: '/eicr-certificate-essex', label: 'EICR certificate' },
  consumerUnit: { path: '/consumer-unit-replacement-essex', label: 'consumer unit (fuse box) replacement' },
  ev: { path: '/ev-charging-essex', label: 'EV charger installation' },
  contractors: { path: '/electrical-contractors-essex', label: 'commercial electrical contractors' },
};

export interface TownJob {
  service: ServiceKey;
  /** Town-specific explanation of why/when this job comes up locally */
  text: string;
}

export interface TownData {
  name: string;
  slug: string; // route, e.g. /electrician-harlow
  title: string; // <= 60 chars
  description: string; // <= 155 chars
  keywords: string;
  strapline: string;
  postcodes: string;
  localAreas: string[];
  intro: string[];
  insightsHeading: string;
  insights: string[];
  jobs: TownJob[];
  /** Local council (used in the "planning work" section) */
  council: string;
  /** Unique practical paragraph: access, paperwork, working around local needs */
  planningNote: string;
  faqs: { q: string; a: string }[];
}

export const TOWNS: Record<string, TownData> = {
  Harlow: {
    name: 'Harlow',
    slug: '/electrician-harlow',
    title: 'Electrician Harlow | NICEIC Approved, 24/7 | Parker',
    description:
      'Local electrician in Harlow (CM17 to CM20): rewires, consumer units and EICRs by NICEIC approved engineers, based in CM18. Call for a free quote.',
    keywords: 'electrician harlow, electrician in harlow, emergency electrician harlow, domestic electrician harlow, EICR harlow',
    strapline: 'NICEIC approved electricians based right here in Harlow, Essex',
    postcodes: 'CM17, CM18, CM19 and CM20',
    localAreas: ['Old Harlow', 'Mark Hall', 'Netteswell', 'Bush Fair', 'Great Parndon', 'Church Langley', 'Sumners', 'Little Parndon'],
    intro: [
      "Parker Electrical Solutions is based in Harlow, so when you search for an electrician in Harlow you are looking for a local business, not a call centre. We work on homes, rental properties and commercial premises across the town, from the older neighbourhoods around Old Harlow to the newer developments at Church Langley.",
      "Every job is carried out by an NICEIC approved electrician to the current 18th Edition wiring regulations, and you get a free, no-obligation quote before any work is booked. Call, message us on WhatsApp or use the quick form on this page.",
    ],
    insightsHeading: 'Electrical Work in Harlow Homes and Businesses',
    insights: [
      "Harlow was one of the UK's original post-war new towns, so a large share of its housing dates from the 1950s to the 1970s. Wiring of that age often still has older fuse boards, limited socket provision and ageing cable insulation. It is one of the most common reasons Harlow homeowners ask us for an electrical safety check or a partial or full rewire.",
      "The town also has a busy commercial side. The Pinnacles and Templefields industrial estates, the town centre retail units and the offices around the station all need regular testing, maintenance and the occasional fit-out. Landlords and letting agents in Harlow also rely on up-to-date EICR certificates to stay compliant.",
    ],
    jobs: [
      { service: 'rewire', text: "Post-war Harlow homes with original wiring, rubber or early PVC cabling and too few sockets for modern use." },
      { service: 'consumerUnit', text: "Replacing old fuse boxes with a modern consumer unit that has RCD protection." },
      { service: 'eicr', text: "Landlord and homeowner safety reports, including for Harlow lettings that change hands often." },
      { service: 'emergency', text: "Power loss, tripping circuits, burning smells and other faults at any hour." },
    ],
    council: "Harlow District Council",
    planningNote: "Because we are based in Harlow, we can usually come out to look at a job before quoting. Most of the town's housing sits on wide, easy-access estates, which keeps scaffolding and parking simple. If your plans involve a new circuit, a consumer unit or work in a bathroom or kitchen, the job is notifiable under the Building Regulations. We handle that through our registration and give you the compliance certificate afterwards, so there is nothing extra for you to chase with the council.",
    faqs: [
      { q: 'Are you really based in Harlow?', a: "Yes. Our address is on The Briars in Harlow (CM18), so Harlow is our home patch and the quickest place for us to get to." },
      { q: 'Do you work on the industrial estates in Harlow?', a: "Yes. We carry out testing, distribution board upgrades and general maintenance for businesses, including units on the Pinnacles and Templefields estates." },
      { q: 'My Harlow house still has its original wiring. Does it need replacing?', a: "Not always. Wiring from the new-town era can be safe if it tests well. An EICR will show whether it needs a rewire, a partial rewire or just a new consumer unit. We'll explain the findings plainly." },
      { q: 'Can you provide an EICR for my Harlow rental property?', a: "Yes. Landlords in England need a valid EICR for each tenancy, and we issue the certificate and a clear list of any remedial work." },
      { q: 'Do you offer an emergency electrician in Harlow at night and weekends?', a: "Yes, our emergency call-out service runs 24 hours a day, 7 days a week. If you smell burning or see scorching, switch off at the mains if it is safe to do so and call us." },
      { q: 'How do I get a quote for electrical work in Harlow?', a: "Call or WhatsApp us, or fill in the quick form on this page. We'll talk through the job and arrange a free, no-obligation quote." },
    ],
  },

  Basildon: {
    name: 'Basildon',
    slug: '/electrician-basildon',
    title: 'Electrician Basildon | NICEIC Approved, 24/7 | Parker',
    description:
      'Electrician in Basildon, Laindon, Pitsea and Wickford: rewires, fuse boards, EICRs and EV chargers. NICEIC approved, 24/7 cover. Call for a free quote.',
    keywords: 'electrician basildon, electrician in basildon, emergency electrician basildon, commercial electrician basildon, EICR basildon',
    strapline: 'Reliable NICEIC approved electrical work in Basildon, Essex',
    postcodes: 'SS11 to SS16, plus Billericay (CM11/CM12)',
    localAreas: ['Laindon', 'Pitsea', 'Vange', 'Wickford', 'Billericay', 'Langdon Hills', 'Nevendon', 'Pipps Hill'],
    intro: [
      "When you need an electrician in Basildon, Parker Electrical Solutions covers the whole town and the surrounding area, from quick fault-finding at a home in Laindon to larger installations at the Pipps Hill and Nevendon Road industrial estates.",
      "Our electricians are NICEIC approved, work to the 18th Edition wiring regulations and give you a free, no-obligation quote before any work starts. You can call us, message on WhatsApp or use the quick quote form below.",
    ],
    insightsHeading: 'Why Electrical Work in Basildon Is So Varied',
    insights: [
      "Basildon was designated a new town in 1949, and much of its housing was built through the 1950s, 60s and 70s. Older estates around Pitsea and Vange often still have original wiring and fuse boards, while newer developments towards Wickford and Billericay are the usual place for EV charger installations and additional circuits for extensions.",
      "On the commercial side, Basildon has some of the largest industrial and trade areas in Essex. Warehouses and light industrial units need three-phase supplies, distribution board upgrades and periodic testing, and shops and offices in the town centre need regular maintenance. The same team handles the domestic and the commercial work.",
    ],
    jobs: [
      { service: 'rewire', text: "Older estate homes in Pitsea, Vange and Laindon where wiring and fuse boards date from the new-town years." },
      { service: 'ev', text: "Driveway chargers for newer homes around Wickford and Billericay." },
      { service: 'contractors', text: "Three-phase supplies, distribution boards and testing for units on the local industrial estates." },
      { service: 'emergency', text: "Faults, power loss and tripping circuits, day or night." },
    ],
    council: "Basildon Borough Council",
    planningNote: "Many Basildon homes were built to a repeating pattern, so we often know what we will find behind the walls before we start, which helps us give a quote that holds. For notifiable work such as new circuits or a consumer unit change, we deal with the Building Regulations notification and give you the certificate. Business customers on the industrial estates can book testing and maintenance outside trading hours, so your premises are not disrupted.",
    faqs: [
      { q: 'Which parts of Basildon do you cover?', a: "All of it: Basildon town centre, Laindon, Pitsea, Vange, Langdon Hills, plus Wickford and Billericay, and the Pipps Hill and Nevendon Road industrial areas." },
      { q: 'Do you handle commercial electrical work in Basildon?', a: "Yes. We do maintenance and testing for shops and offices as well as distribution board upgrades and three-phase work for industrial units." },
      { q: 'Is there an emergency electrician in Basildon outside office hours?', a: "Yes. Our emergency service is available 24/7, including weekends and bank holidays. Call us and we will arrange a visit as quickly as we can." },
      { q: 'How much does electrical work in Basildon cost?', a: "It depends on the job. A socket repair and a full rewire are very different. We give a free, no-obligation quote before any work starts so you know where you stand." },
      { q: 'Can you install an EV charger at my Basildon home?', a: "Yes. We install home chargers and check that your consumer unit and supply can support one, upgrading the board if it needs it." },
      { q: 'How do I book an electrician in Basildon?', a: "Call or WhatsApp us, or fill in the quick form on this page. For non-emergencies we usually come back to you the same day to arrange a visit." },
    ],
  },

  Chelmsford: {
    name: 'Chelmsford',
    slug: '/electrician-chelmsford',
    title: 'Electrician Chelmsford | NICEIC Approved | Parker',
    description:
      'Electrician in Chelmsford, Springfield and Great Baddow: rewires, EICRs and EV chargers by NICEIC approved engineers. 24/7 cover. Call for a free quote.',
    keywords: 'electrician chelmsford, electrician in chelmsford, emergency electrician chelmsford, EICR chelmsford, house rewire chelmsford',
    strapline: 'NICEIC approved electricians for Chelmsford homes and businesses',
    postcodes: 'CM1, CM2 and CM3',
    localAreas: ['Chelmsford city centre', 'Springfield', 'Great Baddow', 'Chelmer Village', 'Moulsham', 'Broomfield', 'Writtle', 'Beaulieu Park'],
    intro: [
      "Parker Electrical Solutions provides NICEIC approved electrical services across Chelmsford and the villages around it. Whether you are in the city centre, Springfield, Great Baddow or Chelmer Village, our electricians can help with everything from a faulty circuit to a full rewire.",
      "We give a free, no-obligation quote before any work is booked, and every job is completed to the 18th Edition wiring regulations with the right certification.",
    ],
    insightsHeading: 'Electrical Work Across Chelmsford',
    insights: [
      "Chelmsford has a wide mix of property types. Victorian and Edwardian terraces around Moulsham and the city centre often have wiring and consumer units that have been added to over many years, and they are common candidates for a safety inspection or a partial rewire. Outlying villages such as Writtle and Broomfield have period cottages and larger detached homes with their own demands.",
      "Newer areas, including developments around Beaulieu Park, are where we are more often asked about EV chargers, additional circuits and smart lighting. The city is also a busy commercial centre, with shops, offices and hospitality venues that need regular testing and maintenance, and a large rental market where landlords need valid EICRs.",
    ],
    jobs: [
      { service: 'rewire', text: "Older terraces and period homes in Moulsham, Springfield and the villages, often with added-to wiring." },
      { service: 'eicr', text: "Landlord and letting agent safety reports across Chelmsford's large rental market." },
      { service: 'ev', text: "Home chargers for newer developments and driveways across the city." },
      { service: 'contractors', text: "Testing, maintenance and fit-out electrics for city-centre shops, offices and venues." },
    ],
    council: "Chelmsford City Council",
    planningNote: "Chelmsford's city-centre streets can be tight for parking, so we plan visits around access and tell you in advance what we need, such as a clear route to the consumer unit. Where work is notifiable under the Building Regulations, we notify it and issue the compliance certificate, which matters when you sell or remortgage. For landlords with several properties, we can inspect them in one visit and provide a separate report for each.",
    faqs: [
      { q: 'Do you cover the villages around Chelmsford?', a: "Yes. We cover Chelmsford city centre and areas such as Springfield, Great Baddow, Broomfield, Writtle and Chelmer Village." },
      { q: 'Is there a 24/7 emergency electrician in Chelmsford?', a: "Yes. Our emergency call-out service runs around the clock. Call us with a description of the fault and we will arrange a visit as fast as we can." },
      { q: 'I am a landlord in Chelmsford. How often do I need an EICR?', a: "In England, rented homes need an EICR at least every five years, or sooner if the report says so. We carry out the inspection and give you a clear certificate and list of any remedial work." },
      { q: 'Can you replace the fuse box in my Chelmsford home?', a: "Yes. We fit modern consumer units with RCD protection and issue the certificate. See our consumer unit replacement page for what is involved." },
      { q: 'Do you work on commercial premises in Chelmsford?', a: "Yes, including shops, offices and hospitality venues. We handle testing, maintenance, fault finding and small fit-outs." },
      { q: 'How do I get a free quote for electrical work in Chelmsford?', a: "Call or WhatsApp us, or use the quick form on this page. We will discuss the job and arrange a free, no-obligation quote." },
    ],
  },

  Brentwood: {
    name: 'Brentwood',
    slug: '/electrician-brentwood',
    title: 'Electrician Brentwood | NICEIC Approved | Parker',
    description:
      'Electrician in Brentwood, Shenfield and Hutton: rewires, lighting, EICRs and EV chargers by NICEIC approved engineers. 24/7 cover. Call for a free quote.',
    keywords: 'electrician brentwood, electrician in brentwood, electrician shenfield, emergency electrician brentwood, EV charger brentwood',
    strapline: 'Careful, certified electrical work in Brentwood, Shenfield and Hutton',
    postcodes: 'CM13, CM14 and CM15',
    localAreas: ['Brentwood town centre', 'Shenfield', 'Hutton', 'Pilgrims Hatch', 'Warley', 'Ingrave', 'Herongate', 'Kelvedon Hatch'],
    intro: [
      "If you are looking for an electrician in Brentwood, Parker Electrical Solutions covers the town, Shenfield, Hutton and the villages around them. We work on family homes, period properties and local businesses, with a focus on tidy, careful work.",
      "Our electricians are NICEIC approved and every job comes with a free, no-obligation quote and the certification the work needs.",
    ],
    insightsHeading: 'Electrical Needs in Brentwood and Shenfield',
    insights: [
      "Brentwood has many larger detached and semi-detached homes, plus period properties in and around the town centre and villages such as Ingrave and Herongate. Electrical projects here are often about quality of finish: lighting schemes, kitchen and extension circuits, outdoor power and smart-home wiring, alongside rewires of older houses.",
      "Because Shenfield has a fast rail link into London, many homeowners here are commuters with busy schedules, so they usually want a clear plan and a firm arrangement for the work. EV chargers are also a frequent request on driveways. The High Street and surrounding retail and office units need testing and maintenance too.",
    ],
    jobs: [
      { service: 'rewire', text: "Period homes and older detached houses where wiring has not kept pace with how the house is used." },
      { service: 'ev', text: "Dedicated home chargers on Brentwood and Shenfield driveways." },
      { service: 'consumerUnit', text: "Modern consumer units for homes still on older fuse boxes." },
      { service: 'eicr', text: "Safety reports for landlords, home movers and buyers." },
    ],
    council: "Brentwood Borough Council",
    planningNote: "Parts of Brentwood sit within conservation areas, and some homes are listed or have protected features, so external lighting, cable routes and outbuilding supplies may need extra thought. We can advise on what is likely to need permission, and we leave the finishes tidy so the work matches the property. Notifiable work is registered by us and you receive the certificate on completion, ready for your records.",
    faqs: [
      { q: 'Do you cover Shenfield and Hutton as well as Brentwood?', a: "Yes. We cover Brentwood town centre, Shenfield, Hutton, Pilgrims Hatch, Warley and nearby villages." },
      { q: 'Can you install an EV charger at my Brentwood home?', a: "Yes. We install home charge points and check that your supply and consumer unit can support one, upgrading the board where needed." },
      { q: 'Do you do lighting design and installation in Brentwood?', a: "Yes. We install and upgrade interior and exterior lighting, including dimmable schemes and garden lighting, and can advise on layout." },
      { q: 'Are you NICEIC approved to work in older Brentwood houses?', a: "We are NICEIC approved and certify our work. Older houses often need careful routing and a survey first, which we cover in the free quote." },
      { q: 'Is there an emergency electrician in Brentwood at weekends?', a: "Yes, our emergency service runs 24/7. Call us and tell us what has happened." },
      { q: 'How do I get a quote in Brentwood?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  'East London': {
    name: 'East London',
    slug: '/electrician-east-london',
    title: 'Electrician East London | NICEIC Approved | Parker',
    description:
      'Electrician in Stratford, Romford and Ilford: landlord EICRs, rewires and fuse boards by NICEIC approved engineers. 24/7 cover. Call for a free quote.',
    keywords: 'electrician east london, electrician stratford, electrician romford, electrician ilford, landlord EICR east london',
    strapline: 'NICEIC approved electricians bridging Essex and East London',
    postcodes: 'E, IG and RM postcodes',
    localAreas: ['Stratford', 'Romford', 'Ilford', 'Barking', 'Dagenham', 'Hornchurch', 'Upminster', 'Leyton'],
    intro: [
      "Parker Electrical Solutions works across East London as well as Essex. From modern apartments in Stratford to older family homes in Romford and Ilford, our electricians provide certified domestic and commercial electrical work with the same standards on both sides of the border.",
      "You get a free, no-obligation quote, a clear explanation of what needs doing and the certification for the work.",
    ],
    insightsHeading: 'Electrical Work in East London',
    insights: [
      "East London homes range from Victorian and Edwardian terraces to 1930s suburban houses and modern flats. Older properties often need rewiring, consumer unit upgrades or new circuits, while flats and conversions need careful work around shared structures and limited access. Many properties here are rented, so landlord EICR certificates make up a large share of the enquiries we get.",
      "There is also a steady demand for commercial electrical work: shops, restaurants, small offices and workshops that need maintenance, testing and emergency repairs without a long wait. We cover the boroughs that sit between our Essex base and central London, including Newham, Havering, Redbridge and Barking and Dagenham.",
    ],
    jobs: [
      { service: 'eicr', text: "Landlord and letting agent safety reports for flats and houses across East London." },
      { service: 'rewire', text: "Rewires for Victorian, Edwardian and 1930s homes with outdated wiring." },
      { service: 'consumerUnit', text: "Consumer unit upgrades in houses and flats still on old fuse boxes." },
      { service: 'emergency', text: "Emergency call-outs for homes and small businesses in Stratford, Romford and Ilford." },
    ],
    council: "the relevant London borough",
    planningNote: "East London covers several councils, including Newham, Redbridge, Havering and Barking and Dagenham, and requirements for landlords and flats can differ between them. We can explain what applies to your property and what paperwork your letting agent or managing agent may ask for. Access to flats often depends on building management, so we agree timings with you before the visit, and we issue the certificates the work requires.",
    faqs: [
      { q: 'Which parts of East London do you cover?', a: "We cover areas including Stratford, Romford, Ilford, Barking, Dagenham, Hornchurch and Upminster. Call us if you are unsure whether we reach your street." },
      { q: 'Do you provide EICR certificates for East London landlords?', a: "Yes. We carry out the inspection, issue the report and give a clear list of any remedial work needed to meet requirements." },
      { q: 'Is there a 24/7 emergency electrician in East London?', a: "Yes. Our emergency service is available around the clock across our East London coverage area." },
      { q: 'Can you work in flats and converted properties?', a: "Yes. We are used to limited access, shared risers and conversions, and we plan the work so it causes as little disruption as possible." },
      { q: 'Do you work for commercial clients in East London?', a: "Yes. We handle maintenance, testing and fault finding for shops, restaurants and small offices." },
      { q: 'How do I get a quote for electrical work in East London?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Southend: {
    name: 'Southend',
    slug: '/electrician-southend',
    title: 'Electrician Southend-on-Sea | NICEIC | Parker',
    description:
      'Electrician in Southend, Leigh-on-Sea and Westcliff: rewires, flat and landlord EICRs and emergencies by NICEIC approved engineers. Call for a free quote.',
    keywords: 'electrician southend, electrician in southend-on-sea, electrician leigh-on-sea, emergency electrician southend, EICR southend',
    strapline: 'Dependable NICEIC approved electrical work across Southend-on-Sea',
    postcodes: 'SS0, SS1, SS2 and SS9',
    localAreas: ['Southend town centre', 'Westcliff-on-Sea', 'Leigh-on-Sea', 'Prittlewell', 'Chalkwell', 'Thorpe Bay', 'Eastwood', 'Southchurch'],
    intro: [
      "From the seafront at Westcliff to the high street in the town centre, Parker Electrical Solutions provides dependable electrical work throughout Southend-on-Sea. We work on family homes, flats, rental properties, guest houses and commercial premises.",
      "Our electricians are NICEIC approved, and you get a free, no-obligation quote before any work starts.",
    ],
    insightsHeading: 'Electrical Work in a Seaside Town',
    insights: [
      "Many Southend properties are Victorian, Edwardian or 1930s seaside homes, large houses converted into flats and former guest houses. These buildings often have old wiring that has been extended or altered many times, and being near the coast can mean damp-affected circuits and corroded fittings. That is why safety inspections and partial rewires are common requests here.",
      "Further inland, towards Prittlewell, Eastwood and Southend Airport, housing is more modern and the work leans towards EV chargers, extensions and smart upgrades. The town also has a large rental market and many small businesses, hotels and cafes that need dependable electrical maintenance.",
      "Southend has a lot of flats and houses converted into flats, where each unit has its own consumer unit and the shared parts are managed separately. We are used to working with landlords, managing agents and leaseholders, and to explaining which parts of an installation are your responsibility and which are not.",
    ],
    jobs: [
      { service: 'eicr', text: "Landlord, flat-conversion and guest house safety reports across the town." },
      { service: 'rewire', text: "Full and partial rewires on older seaside homes with ageing wiring." },
      { service: 'consumerUnit', text: "Replacing old fuse boxes with modern RCD-protected consumer units." },
      { service: 'emergency', text: "Faults and power loss at homes, flats and seafront businesses, day or night." },
    ],
    council: "Southend-on-Sea City Council",
    planningNote: "Seafront and conversion properties in Southend often have shared supplies and old meter positions, so we start with a careful look at what is there before quoting. If you are a landlord or run a guest house, we can combine a safety inspection with any urgent repairs to keep disruption to guests or tenants low. For notifiable work, we handle the Building Regulations notification and give you the certificate.",
    faqs: [
      { q: "Which parts of Southend-on-Sea do you cover?", a: "All of it. That includes Leigh-on-Sea, Westcliff-on-Sea, Thorpe Bay, Prittlewell, Southchurch, Chalkwell and the town centre and seafront, across the SS0, SS1, SS2, SS3 and SS9 postcodes." },
      { q: "My Southend house was built over a century ago. Will it need a full rewire?", a: "Not necessarily. Many Victorian and Edwardian houses have had partial rewires over the years. We test the installation first and tell you what is safe, what is worn out and what can wait. A full rewire is only recommended where the results justify it." },
      { q: "I own a flat in a converted house in Westcliff. Who is responsible for the electrics?", a: "Usually you are responsible for the installation inside your flat, including your consumer unit, while the freeholder or managing agent looks after shared areas such as hallways and communal lighting. We can inspect your flat and advise on what falls where, and work with your managing agent if the problem is in a shared supply." },
      { q: "Do you work with Southend guest houses, hotels and seafront businesses?", a: "Yes. We carry out periodic electrical testing, emergency lighting checks, fault finding and repairs for hospitality and seafront businesses. We can plan work around guest changeovers and busy seasons." },
      { q: "Does the sea air damage electrics in Southend?", a: "It can. Salt and damp corrode outdoor sockets, garden lighting, junction boxes and older consumer units near the seafront. We use suitably rated fittings outside and look for corrosion and moisture during inspections, particularly on seafront and ground-floor properties." },
      { q: "Can you fit an EV charger if my Southend home has no driveway?", a: "Sometimes. It depends on where the car can be parked and whether a safe cable route is possible. We look at your property, your supply and your parking arrangements before we quote, and we will tell you honestly if a charger is not practical at your address." },
    ],
  },

  Grays: {
    name: 'Grays',
    slug: '/electrician-grays',
    title: 'Electrician Grays | NICEIC Approved | Parker',
    description:
      'Electrician in Grays, Thurrock and Chafford Hundred: rewires, EICRs and industrial work by NICEIC approved engineers. 24/7 cover. Call for a quote.',
    keywords: 'electrician grays, electrician in grays essex, electrician thurrock, emergency electrician grays, electrician chafford hundred',
    strapline: 'NICEIC approved electrical work for Grays and Thurrock',
    postcodes: 'RM16, RM17 and RM20',
    localAreas: ['Grays town centre', 'Chafford Hundred', 'West Thurrock', 'Little Thurrock', 'Stifford Clays', 'South Ockendon', 'Orsett', 'Lakeside'],
    intro: [
      "Grays sits at the heart of Thurrock, close to Lakeside and the busy Thames-side industrial corridor, and Parker Electrical Solutions serves homes and businesses right across the area.",
      "From a domestic rewire in Chafford Hundred to an extra circuit in a new-build in West Thurrock or electrical upgrades at a warehouse, our NICEIC approved electricians carry out the work to the same standard, with a free, no-obligation quote first.",
    ],
    insightsHeading: 'Electrical Work in Grays and Thurrock',
    insights: [
      "Thurrock is a mix of older housing around Grays town centre and Little Thurrock, post-war estates such as Stifford Clays and South Ockendon, and newer developments such as Chafford Hundred. Older homes tend to need rewires and consumer unit upgrades, while newer ones are more often about additional circuits, snagging and EV chargers.",
      "The Thames-side corridor has many logistics, distribution and industrial sites, as well as the Lakeside shopping area. Those premises need three-phase supplies, distribution board work and regular testing and maintenance. We cover both the domestic and commercial sides of that work.",
      "Homeowners in Grays and Chafford Hundred often ask us about the same few jobs: more sockets for a growing household, a fuse box that keeps tripping, or a charger on the drive. We look at the condition of the existing installation first, because the right answer depends on what is behind the walls, not just what you want on them.",
    ],
    jobs: [
      { service: 'rewire', text: "Older housing around Grays, Little Thurrock and the post-war estates." },
      { service: 'contractors', text: "Warehouse, logistics and light industrial electrics along the Thames-side corridor." },
      { service: 'ev', text: "Chargers for newer homes in Chafford Hundred and across Thurrock." },
      { service: 'eicr', text: "Landlord and commercial safety reports." },
    ],
    council: "Thurrock Council",
    planningNote: "In Thurrock we regularly work around shift patterns, delivery times and site access rules, so commercial customers can tell us when the premises are quiet. For homeowners, we plan visits around your day, whether you are commuting out of Grays station or working from home. Notifiable work is registered through us, and you get the compliance certificate on completion.",
    faqs: [
      { q: 'Which areas near Grays do you cover?', a: "Grays town centre, Chafford Hundred, West Thurrock, Little Thurrock, Stifford Clays, South Ockendon and the surrounding RM postcodes." },
      { q: 'Do you work on warehouses and industrial units near Grays?', a: "Yes. We carry out installations, distribution board upgrades, testing and maintenance for industrial and warehouse premises along the Thames-side corridor." },
      { q: 'Can you handle new-build snagging and extra circuits in Grays?', a: "Yes. We add circuits, sockets and lighting to new-build homes, and handle electrical snagging, as well as full rewires on older houses." },
      { q: 'Is there a 24/7 emergency electrician in Grays?', a: "Yes. Our emergency service is available day and night across Grays and Thurrock." },
      { q: 'Do you provide EICRs for Grays landlords?', a: "Yes. We issue EICRs for domestic landlords and for commercial premises, with a clear list of any remedial work." },
      { q: 'How do I get a quote in Grays?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Shoeburyness: {
    name: 'Shoeburyness',
    slug: '/electrician-shoeburyness',
    title: 'Electrician Shoeburyness | NICEIC Approved | Parker',
    description:
      'Electrician in Shoeburyness and SS3: rewires, conversions and EICRs by NICEIC approved engineers, with 24/7 emergency cover. Call for a free quote today.',
    keywords: 'electrician shoeburyness, electrician in shoeburyness, emergency electrician shoeburyness, electrical contractors shoeburyness, electrician SS3',
    strapline: 'NICEIC approved electrical contractors in Shoeburyness, Essex',
    postcodes: 'SS3',
    localAreas: ['Shoeburyness town', 'Gunners Park', 'East Beach', 'Thorpe Bay', 'Great Wakering', 'Southend East', 'North Shoebury', 'Garrison area'],
    intro: [
      "Shoeburyness has a distinct property mix, from converted former garrison buildings near Gunners Park to traditional seafront housing near East Beach. Parker Electrical Solutions handles both, along with standard domestic and light commercial electrical work across SS3.",
      "Our electricians are NICEIC approved, and you get a free, no-obligation quote before any work starts.",
    ],
    insightsHeading: 'Electrical Work in Shoeburyness',
    insights: [
      "Older conversions and period buildings can have thick walls, mixed wiring from different eras and awkward cable routes, which makes a survey before any work especially important. Seafront homes face a different issue: salt air and damp, which can take a toll on fittings, outdoor electrics and older circuits.",
      "Newer housing built on former garrison land and around North Shoebury has a different set of needs: extra sockets, outdoor power, EV chargers and smart lighting. Small local businesses on the high street and around the seafront need dependable electrical maintenance too, and we are close enough to Southend to cover emergency work quickly.",
      "Local businesses along the seafront and around the high street, including cafes, shops and small workshops, depend on their lighting, refrigeration and tills staying on. We can carry out periodic testing and fault finding with as little disruption to trading as possible, and an emergency visit if something fails out of hours.",
    ],
    jobs: [
      { service: 'rewire', text: "Period buildings and conversions where wiring needs updating without damaging the fabric." },
      { service: 'eicr', text: "Safety reports for landlords and owners of seafront and garrison-conversion properties." },
      { service: 'ev', text: "Chargers for newer homes in North Shoebury and the garrison area." },
      { service: 'emergency', text: "Faults and power loss across Shoeburyness and the Southend-on-Sea borough." },
    ],
    council: "Southend-on-Sea City Council",
    planningNote: "Shoeburyness sits at the far end of the Southend borough, so we plan visits carefully to avoid wasted trips and give you a clear time window. For older conversions, we start with a survey so there are no surprises when walls or floors are opened. For notifiable work, we notify the Building Regulations through our registration and give you the certificate afterwards.",
    faqs: [
      { q: 'Do you work on converted garrison and period buildings in Shoeburyness?', a: "Yes. We are used to older conversions and plan the work around the building, usually starting with a survey so the quote reflects what is involved." },
      { q: 'Which areas do you cover in and around Shoeburyness?', a: "Shoeburyness town, Gunners Park, East Beach, North Shoebury and the wider SS3 postcode, plus nearby Southend and Great Wakering." },
      { q: 'Is the sea air a problem for electrics?', a: "It can be. Salt and damp can corrode outdoor fittings and older circuits, so we use suitably rated materials and check outdoor and damp-prone areas during inspections." },
      { q: 'Is there a 24/7 emergency electrician in Shoeburyness?', a: "Yes. Our emergency service covers Shoeburyness and the rest of the Southend-on-Sea borough, day and night." },
      { q: 'Are you NICEIC approved for work in SS3?', a: "Yes. All our work in Shoeburyness is carried out to NICEIC approved standards and certified where required." },
      { q: 'How do I get a quote in Shoeburyness?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Rayleigh: {
    name: 'Rayleigh',
    slug: '/electrician-rayleigh',
    title: 'Electrician Rayleigh | NICEIC Approved | Parker',
    description:
      'Electrician in Rayleigh, SS6: loft conversions, extensions, rewires and EV chargers by NICEIC approved engineers. 24/7 cover. Call for a free quote.',
    keywords: 'electrician rayleigh, electrician in rayleigh essex, loft conversion electrician rayleigh, emergency electrician rayleigh, EV charger rayleigh',
    strapline: 'NICEIC approved electricians for Rayleigh homes and extensions',
    postcodes: 'SS6',
    localAreas: ['Rayleigh town centre', 'Rayleigh Weir', 'Rayleigh Mount', 'Hockley', 'Rochford', 'Hullbridge', 'Daws Heath', 'Eastwood'],
    intro: [
      "Rayleigh is a popular commuter town close to the Liverpool Street line, and plenty of homeowners here are extending, converting and modernising their properties. Parker Electrical Solutions helps with the electrical side of that work and with everyday repairs.",
      "From loft conversions near Rayleigh Mount to rewires on older homes in the town centre, our NICEIC approved electricians deliver safe, certified work and a free, no-obligation quote.",
    ],
    insightsHeading: 'Electrical Projects in Rayleigh Homes',
    insights: [
      "Rayleigh's mix of 1930s semis, post-war houses and larger detached homes means electrical needs change from street to street. Older properties often need rewiring or a new consumer unit before an extension or conversion can be signed off, and loft conversions need new circuits, lighting and smoke detection planned alongside the build.",
      "Many Rayleigh homeowners also ask about smart lighting, smart consumer units and EV chargers as part of a wider home upgrade. We can plan the electrics as part of the project and certify the work for building control. Small shops and businesses in the town centre and around the Weir get the same service.",
      "Whether it is a new kitchen in a 1930s semi near the town centre or a first-floor extension on a larger plot, the electrics need to be thought about before the plaster goes on. We can survey the existing wiring, agree what can stay and what has to change, and give you a written quote before any work begins.",
    ],
    jobs: [
      { service: 'rewire', text: "Older homes that need updating before or during an extension or loft conversion." },
      { service: 'consumerUnit', text: "New consumer units, including smart models, as part of home upgrades." },
      { service: 'ev', text: "Driveway chargers for commuter households in Rayleigh and nearby villages." },
      { service: 'emergency', text: "Faults and power loss at any hour." },
    ],
    council: "Rochford District Council",
    planningNote: "Rayleigh homeowners often coordinate the electrics with builders, so we are used to working alongside other trades and to fitting in with a build programme. First fix before plastering, second fix after, and the certificate once everything is tested. If your project needs Building Control sign-off, we provide the electrical certificate that your inspector will ask for.",
    faqs: [
      { q: 'Do you do the electrics for loft conversions and extensions in Rayleigh?', a: "Yes. We handle first fix and second fix electrics, including new circuits and lighting, and provide the certification needed for building control." },
      { q: 'Which areas near Rayleigh do you cover?', a: "Rayleigh town centre, the area around Rayleigh Weir, the SS6 postcode, and nearby Hockley, Rochford and Hullbridge." },
      { q: 'Can you fit smart lighting or a smart consumer unit?', a: "Yes. We regularly install smart lighting, smart consumer units and EV chargers as part of home upgrades." },
      { q: 'Do I need a rewire before my Rayleigh extension?', a: "Not always. We inspect the existing installation first and tell you whether the new work can be added to it or whether upgrading is needed." },
      { q: 'Is there an emergency electrician in Rayleigh?', a: "Yes. Our emergency service runs 24/7 across Rayleigh and the surrounding area." },
      { q: 'How do I get a quote in Rayleigh?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Braintree: {
    name: 'Braintree',
    slug: '/electrician-braintree',
    title: 'Electrician Braintree | NICEIC Approved | Parker',
    description:
      'Electrician in Braintree, Witham and Halstead: rewires, commercial fit-outs and EICRs by NICEIC approved engineers. 24/7 cover. Call for a free quote.',
    keywords: 'electrician braintree, electrician in braintree essex, electrician witham, electrician halstead, commercial electrician braintree',
    strapline: 'NICEIC approved electricians for Braintree town and villages',
    postcodes: 'CM7 and CM77',
    localAreas: ['Braintree town centre', 'Witham', 'Halstead', 'Great Notley', 'Black Notley', 'Coggeshall', 'Bocking', 'Rayne'],
    intro: [
      "Braintree is a historic market town with a busy retail scene around Braintree Village and plenty of rural properties in the surrounding villages. Parker Electrical Solutions covers all of it, from shop fit-outs in the town centre to barn conversions near Halstead and Witham.",
      "Our electricians are NICEIC approved and every job starts with a free, no-obligation quote.",
    ],
    insightsHeading: 'Town and Country Electrical Work in Braintree',
    insights: [
      "Braintree district combines a town with newer estates such as those at Great Notley and the surrounding villages full of period cottages, farmhouses and barn conversions. Rural and period properties often have long cable runs, outbuildings and older wiring, so they benefit from a proper inspection before any work, and are usually served by older consumer units.",
      "The commercial side includes shops, offices and units around the town centre and Braintree Village, which need maintenance contracts, lighting upgrades and fit-out electrics. Landlords across Braintree, Witham and Halstead also need valid EICRs for their rented homes.",
      "Many of our Braintree customers ask for the electrics to be planned around the rest of the property: a kitchen extension in Great Notley, a new garden office in Coggeshall, or lighting for a shop unit in the town centre. We look at the whole picture, including how much capacity your supply has left, so that new circuits are added safely rather than squeezed onto an old board.",
    ],
    jobs: [
      { service: 'rewire', text: "Barn conversions, farmhouses and period cottages in the villages around Braintree." },
      { service: 'contractors', text: "Shop and office fit-outs, lighting and maintenance in Braintree town." },
      { service: 'eicr', text: "Landlord safety reports for rentals across Braintree, Witham and Halstead." },
      { service: 'ev', text: "Chargers for newer estates and rural driveways." },
    ],
    council: "Braintree District Council",
    planningNote: "Rural jobs around Braintree often involve long cable runs, outbuildings, garden supplies and older fuse boards, so we usually recommend a site visit before quoting. It saves cost and avoids surprises. For notifiable work, we handle the Building Regulations notification and give you the certificate. Shop and office customers in the town can arrange work outside opening hours.",
    faqs: [
      { q: 'Do you cover the villages around Braintree?', a: "Yes. We cover Braintree town and nearby areas including Witham, Halstead, Great Notley, Coggeshall and surrounding villages in CM7 and CM77." },
      { q: 'Can you rewire barn conversions and farmhouses?', a: "Yes. Rural and period properties are a regular part of the work in this area. We survey first, since cable runs and outbuildings affect the plan." },
      { q: 'Do you do commercial work in Braintree?', a: "Yes. We carry out retail and office fit-outs, lighting upgrades and maintenance in and around Braintree." },
      { q: 'Can you install a charger at a rural property near Braintree?', a: "Yes. We check your supply and the cable route, including to outbuildings or detached garages, before fitting a charger." },
      { q: 'Is there an emergency electrician in Braintree?', a: "Yes. Our emergency service is available 24/7 across Braintree and the surrounding villages." },
      { q: 'How do I get a quote in Braintree?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Tendring: {
    name: 'Tendring',
    slug: '/electrician-tendring',
    title: 'Electrician Tendring | NICEIC Approved | Parker',
    description:
      'Electrician in Clacton, Frinton, Walton and Harwich: holiday-let EICRs, rewires and fuse boards by NICEIC approved engineers. Call for a free quote today.',
    keywords: 'electrician tendring, electrician clacton, electrician frinton, electrician harwich, holiday let EICR tendring',
    strapline: 'NICEIC approved electricians covering the Essex coast of Tendring',
    postcodes: 'CO11, CO12, CO13, CO15 and CO16',
    localAreas: ['Clacton-on-Sea', 'Frinton-on-Sea', 'Walton-on-the-Naze', 'Harwich', 'Dovercourt', 'Manningtree', 'Jaywick', 'Brightlingsea'],
    intro: [
      "The Tendring district covers a long stretch of the Essex coast, from Clacton-on-Sea and Frinton-on-Sea to Walton-on-the-Naze and Harwich. Parker Electrical Solutions serves the whole area, with electricians experienced in both coastal homes and let properties.",
      "Every job comes with a free, no-obligation quote, NICEIC approved workmanship and the paperwork the job needs.",
    ],
    insightsHeading: 'Seaside, Holiday-Let and Caravan Park Electrics',
    insights: [
      "Tendring has a particular mix: seafront homes, retirement properties, holiday lets and caravan parks. Coastal air and damp wear on outdoor fittings and older circuits, and holiday lets bring seasonal demand and the need for up-to-date safety paperwork between guests. Caravan parks and chalets have their own supply and safety requirements in the wiring regulations.",
      "There is also steady domestic work, including rewires on older homes, consumer unit replacements and EV chargers, plus small commercial work for shops, cafes and amusement businesses along the coast. Because the district is spread out, we plan visits so travel does not hold up your job.",
      "If you own a second home or a let property in Clacton, Frinton or Walton, we can inspect the electrics while you are away, report back with clear notes and photographs of any problems, and complete repairs before your next guests arrive. That way, issues are found by us rather than by a visitor on a Saturday night.",
    ],
    jobs: [
      { service: 'eicr', text: "Safety reports for holiday lets, landlords and second-home owners along the coast." },
      { service: 'rewire', text: "Older seafront and retirement homes with ageing wiring and fuse boards." },
      { service: 'consumerUnit', text: "Modern consumer units with RCD protection to replace old fuse boxes." },
      { service: 'emergency', text: "Emergency call-outs across the Tendring peninsula." },
    ],
    council: "Tendring District Council",
    planningNote: "The Tendring district is spread out, so we plan visits by area and give you a time window rather than a vague day. Holiday-let owners can book inspections between guests, and we explain the findings in plain English so you know what is urgent and what can wait. For notifiable work, we handle the Building Regulations notification and supply the certificate.",
    faqs: [
      { q: 'Which towns in Tendring do you cover?', a: "The whole district, including Clacton-on-Sea, Frinton-on-Sea, Walton-on-the-Naze, Harwich, Dovercourt, Manningtree and Brightlingsea." },
      { q: 'Do you provide EICRs for holiday lets and caravans?', a: "Yes. We regularly provide EICR certificates and electrical safety checks for holiday lets, and can advise on caravan park and chalet supplies." },
      { q: 'Do you do emergency call-outs along the Tendring coast?', a: "Yes. Our emergency service runs 24/7 across the Tendring peninsula, including the coastal towns." },
      { q: 'Does the sea air affect my electrics?', a: "It can. Salt and damp corrode outdoor fittings and older circuits, so we use suitably rated materials and look at outdoor and damp-prone areas during inspections." },
      { q: 'Can you work on retirement and older homes in Clacton and Frinton?', a: "Yes. We carry out rewires, consumer unit replacements and extra sockets, working tidily and explaining the work before we start." },
      { q: 'How do I get a quote in Tendring?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Colchester: {
    name: 'Colchester',
    slug: '/electrician-colchester',
    title: 'Electrician Colchester | NICEIC Approved | Parker',
    description:
      'Electrician in Colchester, Wivenhoe and Stanway: listed-building rewires, HMO and landlord EICRs and EV chargers by NICEIC engineers. Call for a quote.',
    keywords: 'electrician colchester, electrician in colchester, landlord EICR colchester, HMO electrician colchester, emergency electrician colchester',
    strapline: 'NICEIC approved electricians for Colchester homes, landlords and businesses',
    postcodes: 'CO1 to CO4',
    localAreas: ['Colchester town centre', 'Wivenhoe', 'Stanway', 'Highwoods', 'Lexden', 'Mile End', 'Old Heath', 'Greenstead'],
    intro: [
      "Colchester's mix of historic town-centre buildings, a large student population around the University of Essex and a sizeable garrison community means the electrical work is genuinely varied. Parker Electrical Solutions covers all of it.",
      "From sympathetic rewires in listed properties to landlord EICR certificates on student HMOs, our NICEIC approved electricians deliver certified work with a free, no-obligation quote first.",
    ],
    insightsHeading: 'Period Properties, Student Lets and Commercial Units',
    insights: [
      "As Britain's oldest recorded town, Colchester has many period and listed properties. Rewiring these takes care: cable routes must respect the fabric of the building, and plaster, beams and original features limit what can be done. We plan this on a survey visit so the quote and schedule reflect what the building really needs.",
      "Colchester also has a large private rental sector, including student houses and HMOs around the university and Greenstead. These need regular EICRs, working fire detection and emergency lighting where applicable. Newer estates at Stanway and Highwoods lean towards EV chargers and additional circuits, and town-centre businesses need regular maintenance.",
    ],
    jobs: [
      { service: 'rewire', text: "Sympathetic rewires in period and listed homes in the town centre and Lexden." },
      { service: 'eicr', text: "Landlord, letting agent and HMO safety reports around the university and town." },
      { service: 'ev', text: "Chargers for newer estates in Stanway, Highwoods and across the CO postcodes." },
      { service: 'contractors', text: "Shop, office and hospitality electrics in the town centre." },
    ],
    council: "Colchester City Council",
    planningNote: "If your Colchester property is listed or in a conservation area, tell us at the start, because it affects where cables can go and what can be altered. Landlords of HMOs should check the licensing and safety requirements that apply to their property, and we can supply a current EICR as part of that. For notifiable work, we notify the Building Regulations and give you the compliance certificate.",
    faqs: [
      { q: 'Can you rewire a listed or period property in Colchester?', a: "Yes. We have experience with older properties and plan cable routes to respect the building. Listed building consent may be needed for some work, which we can advise on." },
      { q: 'Do you provide EICRs for HMOs and student lets in Colchester?', a: "Yes. We carry out EICRs for HMOs and rental homes around the University of Essex and the town centre, with a clear report on any remedial work." },
      { q: 'Which areas of Colchester do you cover?', a: "All of Colchester across CO1 to CO4, including the town centre, Lexden, Wivenhoe, Stanway and Highwoods." },
      { q: 'Can you install an EV charger in Colchester?', a: "Yes. We install home and commercial chargers and check the supply and consumer unit first." },
      { q: 'Is there an emergency electrician in Colchester?', a: "Yes. Our emergency service runs 24/7 across Colchester and the surrounding area." },
      { q: 'How do I get a quote in Colchester?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },

  Tilbury: {
    name: 'Tilbury',
    slug: '/electrician-tilbury',
    title: 'Electrician Tilbury | NICEIC Approved | Parker',
    description:
      'Electrician in Tilbury, RM18: three-phase and industrial work plus domestic rewires and EICRs by NICEIC approved engineers. 24/7 cover. Call for a quote.',
    keywords: 'electrician tilbury, electrician in tilbury essex, industrial electrician tilbury, emergency electrician tilbury, three phase electrician thurrock',
    strapline: 'NICEIC approved industrial and domestic electricians in Tilbury',
    postcodes: 'RM18',
    localAreas: ['Tilbury town', 'East Tilbury', 'West Tilbury', 'Chadwell St Mary', 'Linford', 'Port of Tilbury area', 'Orsett', 'Grays'],
    intro: [
      "With one of the UK's busiest ports on its doorstep, Tilbury has strong industrial and commercial electrical demand alongside its residential streets. Parker Electrical Solutions covers both sides of that work across RM18.",
      "From three-phase power for dockside and warehouse operations to standard domestic rewires near the town centre, our NICEIC approved electricians deliver certified, reliable work with a free, no-obligation quote.",
    ],
    insightsHeading: 'Port-Side, Industrial and Domestic Electrical Work',
    insights: [
      "The port and the industrial and logistics sites around Tilbury need electrical contractors who can handle three-phase supplies, distribution boards, lighting for large buildings and planned testing. Downtime is expensive for these businesses, so we plan around operating hours and give a clear scope of work before starting.",
      "The residential side of Tilbury, East Tilbury and Chadwell St Mary is mostly older terraced and semi-detached housing. These homes commonly need rewiring, consumer unit upgrades and EICRs for landlords, plus the occasional emergency fault repair. We cover both from the same team.",
      "For homeowners in Tilbury and East Tilbury, a common starting point is an inspection of an older property you have recently bought or let. The report shows what is safe, what should be improved and what is urgent, so that you can decide what to do and in what order, instead of guessing at what the electrics need.",
    ],
    jobs: [
      { service: 'contractors', text: "Three-phase supplies, warehouse wiring and maintenance for port-side and industrial sites." },
      { service: 'rewire', text: "Older terraced and semi-detached homes with ageing wiring." },
      { service: 'eicr', text: "Landlord and commercial safety reports for Tilbury and East Tilbury." },
      { service: 'emergency', text: "24/7 call-outs for homes and operating businesses." },
    ],
    council: "Thurrock Council",
    planningNote: "Port-side and industrial customers usually need method statements, site induction and agreed working hours, so tell us what your site requires and we will build it into the plan. Domestic customers in Tilbury and East Tilbury can book weekday or evening visits where that suits. For notifiable work, we handle the Building Regulations notification and supply the certificate.",
    faqs: [
      { q: 'Do you do three-phase and industrial electrical work in Tilbury?', a: "Yes. We carry out three-phase installations, warehouse wiring, distribution board work and commercial maintenance for businesses in the area." },
      { q: 'Do you also work on homes in Tilbury?', a: "Yes. We provide domestic services including rewires, consumer unit upgrades and EICR certificates across Tilbury and East Tilbury." },
      { q: 'Which areas near Tilbury do you cover?', a: "Tilbury, East Tilbury, West Tilbury, Chadwell St Mary, Linford and the wider RM18 area, plus nearby Grays." },
      { q: 'Can you work around our operating hours?', a: "Yes. For commercial and industrial customers we plan around your shifts and agree scope and timing before work starts." },
      { q: 'Is there an emergency electrician in Tilbury?', a: "Yes. Our emergency call-out service runs 24/7 across Tilbury and RM18." },
      { q: 'How do I get a quote in Tilbury?', a: "Call or WhatsApp us, or use the quick form on this page. The quote is free and there is no obligation." },
    ],
  },
};

export const TOWN_ORDER = [
  'Harlow', 'Chelmsford', 'Basildon', 'Brentwood', 'East London', 'Southend', 'Grays',
  'Shoeburyness', 'Rayleigh', 'Braintree', 'Tendring', 'Colchester', 'Tilbury',
];

/** Real geography: each town's nearest covered neighbours. Used for cross-linking. */
export const TOWN_ADJACENCY: Record<string, string[]> = {
  Harlow: ['Chelmsford', 'Brentwood', 'Braintree'],
  Chelmsford: ['Harlow', 'Braintree', 'Basildon'],
  Basildon: ['Brentwood', 'Southend', 'Grays'],
  Brentwood: ['Harlow', 'Basildon', 'East London'],
  'East London': ['Brentwood', 'Grays', 'Tilbury'],
  Southend: ['Rayleigh', 'Shoeburyness', 'Basildon'],
  Grays: ['Tilbury', 'East London', 'Basildon'],
  Shoeburyness: ['Southend', 'Rayleigh'],
  Rayleigh: ['Southend', 'Shoeburyness', 'Basildon'],
  Braintree: ['Chelmsford', 'Colchester', 'Harlow'],
  Tendring: ['Colchester', 'Braintree'],
  Colchester: ['Tendring', 'Braintree', 'Chelmsford'],
  Tilbury: ['Grays', 'East London', 'Basildon'],
};
