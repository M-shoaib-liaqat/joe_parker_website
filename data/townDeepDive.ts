import type { ServiceKey } from './towns';

/**
 * Extra long-form sections for the towns closest to page 1 (Harlow, Basildon) and for
 * Southend. All copy is written per town; only general, verifiable local context is
 * used (housing eras, neighbourhood names, postcode districts) — no claims about
 * specific past jobs, prices or reviews.
 */
export interface DeepDive {
  /** Google Maps embed query */
  mapQuery: string;
  areasIntro: string;
  /** Plain list of postcode districts shown in the areas section */
  postcodeDistricts: string[];
  neighbourhoods: { name: string; note: string }[];
  commonJobsIntro: string;
  commonJobs: { title: string; text: string; service?: ServiceKey }[];
  /** Neighbourhood names added to the Service schema's areaServed */
  schemaPlaces: string[];
}

export const DEEP_DIVE: Record<string, DeepDive> = {
  Harlow: {
    mapQuery: 'Harlow, Essex, UK',
    areasIntro:
      "We cover the whole of Harlow and its edges, across the CM17, CM18, CM19 and CM20 postcode districts. Harlow was planned as a set of neighbourhoods, each with its own housing style, so the typical electrical problems differ a little from one part of town to the next. Here is how we think about the main areas.",
    postcodeDistricts: ['CM17', 'CM18', 'CM19', 'CM20'],
    neighbourhoods: [
      { name: 'Old Harlow', note: "The original market town, with older cottages and Georgian and Victorian terraces. Wiring is often a mix of several eras, so we survey carefully before quoting." },
      { name: 'Church Langley', note: "A newer neighbourhood on the eastern side, mostly built from the 1990s. Consumer units here usually already have RCD protection, so the work tends to be extra sockets, home offices, outdoor power and EV chargers." },
      { name: 'Potter Street', note: "A smaller community on the edge of Harlow with a mix of older homes and later infill, where it is unwise to assume what is behind the plaster." },
      { name: 'Mark Hall', note: "A good example of the mid-century new-town estates: terraced and semi-detached homes that are now 60 to 70 years old and often still partly on original wiring." },
      { name: 'Netteswell', note: "An established neighbourhood close to the town centre, with many homes that have been extended or altered over the decades, and circuits that have been added to along the way." },
      { name: 'Bush Fair', note: "An established estate with its own shopping parade, where we see a lot of fuse box upgrades, extra circuits for kitchens and the occasional emergency fault." },
      { name: 'Harlow Town Centre', note: "Flats, shops and offices. Work here is usually testing, maintenance, lighting upgrades and tenant fit-outs, often outside trading hours." },
      { name: 'Templefields and Pinnacles', note: "Harlow's main industrial estates, where we handle distribution boards, three-phase supplies, periodic testing and emergency repairs for businesses." },
    ],
    commonJobsIntro:
      "Harlow was one of the UK's original post-war new towns, laid out under Frederick Gibberd's masterplan from 1947. A great deal of its housing therefore dates from the 1950s and 1960s. That shapes the jobs we are asked to do most often.",
    commonJobs: [
      {
        title: 'Rewiring 1950s and 1960s homes',
        service: 'rewire',
        text: "Wiring installed in the early new-town years was designed for a handful of lights and a few appliances. Insulation can become brittle with age, there are rarely enough sockets for a modern household, and some homes still have rubber or early PVC cabling. We test first, then recommend a full or partial rewire only where the results justify it.",
      },
      {
        title: 'Consumer unit and fuse box upgrades',
        service: 'consumerUnit',
        text: "Many Harlow homes still have old fuse boxes with rewirable fuses and no RCD protection. A modern consumer unit adds protection against shock and fire risk, and is often the first step before a kitchen refit, extension or EV charger. We test every circuit before and after and issue the certificate.",
      },
      {
        title: 'Landlord and homeowner EICRs',
        service: 'eicr',
        text: "With many rented homes around the town centre and stations, and a steady turnover of tenancies, landlords need valid electrical safety reports. Buyers and sellers also order inspections to understand what they are taking on. We report clearly, flagging what is urgent and what can wait.",
      },
      {
        title: 'EV chargers where parking is limited',
        service: 'ev',
        text: "Gibberd's layouts left many Harlow homes with communal garage courts, parking bays or shared driveways. Before quoting a charger we check where the car actually parks, the cable route and the capacity of your supply, rather than assuming a driveway.",
      },
      {
        title: 'Industrial and commercial electrical work',
        service: 'contractors',
        text: "Businesses on the Templefields and Pinnacles estates and in the town centre call us for testing, maintenance contracts, lighting and distribution board upgrades. We can plan work around opening hours so that trading is disrupted as little as possible.",
      },
      {
        title: 'Emergency call-outs',
        service: 'emergency',
        text: "As we are based in Harlow, we are close to the problems when they happen: power loss, tripping circuits, scorched sockets and burning smells. Switch off at the mains if it is safe to do so and call us.",
      },
    ],
    schemaPlaces: ['Old Harlow', 'Church Langley', 'Potter Street', 'Mark Hall', 'Netteswell', 'Bush Fair'],
  },

  Basildon: {
    mapQuery: 'Basildon, Essex, UK',
    areasIntro:
      "We cover Basildon town and the surrounding area, including the SS13, SS14, SS15 and SS16 postcode districts, together with Wickford (SS11 and SS12) and Billericay (CM11 and CM12). Basildon grew in distinct waves, from older plotland bungalows to new-town estates and recent developments, and each has its own electrical quirks.",
    postcodeDistricts: ['SS13', 'SS14', 'SS15', 'SS16', 'SS11', 'SS12', 'CM11', 'CM12'],
    neighbourhoods: [
      { name: 'Laindon', note: "Part of the old plotland landscape, where many homes began as small bungalows that were later extended. Circuits have often been added to over the decades, and it is common to find a mix of old and new wiring." },
      { name: 'Pitsea', note: "A large area of 1960s and 1970s estates and a busy town centre. Typical jobs are fuse box upgrades, rewires of original wiring, and fault finding in houses that have been altered over time." },
      { name: 'Vange', note: "Older housing near the original village, together with new-town estates. We often find ageing consumer units and limited socket provision." },
      { name: 'Fryerns and Kingswood', note: "New-town neighbourhoods close to the centre, with a lot of ex-council and privately owned terraced housing from the 1950s and 1960s." },
      { name: 'Lee Chapel North', note: "A 1960s and 1970s estate, where electrics from the original build are still in use in some homes and are worth testing." },
      { name: 'Langdon Hills', note: "Mixed property types on higher ground, including larger houses and older bungalows with outbuildings and long cable runs." },
      { name: 'Wickford and Billericay', note: "Commuter towns with more recently built homes, where extensions, EV chargers, garden offices and smart lighting are common requests." },
      { name: 'Pipps Hill and Nevendon Road', note: "Industrial and trade areas with warehouses and units that need three-phase supplies, distribution board work and periodic testing." },
    ],
    commonJobsIntro:
      "Basildon was designated a new town in 1949 and most of its housing was built over the following 20 years, on top of the plotland bungalows that were already there. The jobs we are asked to do reflect that mix.",
    commonJobs: [
      {
        title: 'Rewires of new-town and plotland homes',
        service: 'rewire',
        text: "Original wiring in 1950s to 1970s homes is now past its intended life in many cases, and extended plotland bungalows can have circuits added at different times by different people. We test, map out what is there and quote for a full or partial rewire where it is needed.",
      },
      {
        title: 'Consumer unit replacements',
        service: 'consumerUnit',
        text: "A modern consumer unit with RCD protection is a common upgrade across Basildon, Pitsea and Laindon, particularly before a new kitchen, an extension or the sale of a home. We test all circuits and give you the compliance certificate.",
      },
      {
        title: 'EICRs for landlords and buyers',
        service: 'eicr',
        text: "Basildon has a large private rental sector and a lot of buy-to-let investment. We issue EICRs with clear observations and a short list of remedial work, so landlords can stay compliant and buyers know what they are taking on.",
      },
      {
        title: 'EV chargers for newer developments',
        service: 'ev',
        text: "Newer homes around Wickford and Billericay often have a driveway and a modern consumer unit, which makes a home charger simple. For older estates we check supply capacity and cable routes first.",
      },
      {
        title: 'Commercial and industrial installations',
        service: 'contractors',
        text: "Warehouses and trade units at Pipps Hill and Nevendon Road need distribution boards, three-phase supplies, lighting and regular testing. We also look after shops and offices in the town centre.",
      },
      {
        title: 'Emergency fault finding',
        service: 'emergency',
        text: "A tripping consumer unit, a dead ring main or a burning smell cannot wait. We offer 24/7 emergency call-outs across Basildon and the surrounding area.",
      },
    ],
    schemaPlaces: ['Laindon', 'Pitsea', 'Vange', 'Langdon Hills', 'Wickford', 'Billericay'],
  },

  Southend: {
    mapQuery: 'Southend-on-Sea, Essex, UK',
    areasIntro:
      "We cover the whole of Southend-on-Sea, across the SS0, SS1, SS2, SS3 and SS9 postcode districts, from the seafront to the quieter residential streets inland. The borough is long and narrow, so the housing changes quickly from one area to the next: seaside Victorian terraces, grand Edwardian houses, 1930s suburbs and recent developments all sit within a few miles.",
    postcodeDistricts: ['SS0', 'SS1', 'SS2', 'SS3', 'SS9'],
    neighbourhoods: [
      { name: 'Leigh-on-Sea', note: "From the old town beside the estuary to the leafy streets above it, with a mix of fishermen's cottages, Victorian terraces and 1930s houses. Older properties often have wiring that has been altered many times." },
      { name: 'Westcliff-on-Sea', note: "Large Victorian and Edwardian houses, many of them divided into flats. Each flat can have its own consumer unit, and shared areas need separate attention." },
      { name: 'Thorpe Bay', note: "Larger 1930s detached and semi-detached homes, where garden lighting, outbuildings, extensions and smart-home installations are frequent jobs." },
      { name: 'Shoeburyness', note: "The eastern end of the borough, with garrison conversions and seafront homes. See our dedicated Shoeburyness page for more detail." },
      { name: 'Prittlewell', note: "An old village that has been absorbed into the town, with older cottages and Victorian streets next to later housing. Surveys are important here." },
      { name: 'Southchurch and Chalkwell', note: "Established residential areas with a lot of 1930s homes and seafront properties, including flats near the sea where damp and corrosion can affect fittings." },
      { name: 'Southend town centre and seafront', note: "Shops, restaurants, hotels, guest houses and amusements, where work is often urgent and outside trading hours." },
      { name: 'Eastwood and the north of the borough', note: "More recent housing and estates, with extensions, loft conversions and EV chargers among the usual requests." },
    ],
    commonJobsIntro:
      "Southend's character comes from its seaside history. Many properties were built as holiday homes, guest houses and villas between the 1880s and the 1930s, and later adapted. That history shapes the electrical work we see.",
    commonJobs: [
      {
        title: 'Rewires of Victorian and Edwardian houses',
        service: 'rewire',
        text: "Tall, solid-walled houses are slow to rewire well, with long cable routes and floors that have to be lifted carefully. We plan routes to protect period features, give you a written quote and certify the work when it is complete.",
      },
      {
        title: 'Flat conversions and shared supplies',
        service: 'eicr',
        text: "Large houses divided into flats are common in Westcliff and Southend. We inspect each flat's installation and the communal supply, working with landlords, managing agents and leaseholders to establish who is responsible for what.",
      },
      {
        title: 'Coastal and damp-affected electrics',
        text: "Salt air and damp can corrode outdoor fittings, garden lighting and older consumer units near the seafront. We use suitably rated materials outside and check for corrosion and moisture damage during every inspection.",
      },
      {
        title: 'Guest houses, hotels and seafront businesses',
        service: 'contractors',
        text: "Businesses on the seafront and in the town centre need regular testing, emergency lighting checks, fault finding and quick repairs. We can schedule work around peak seasons and guest changeovers.",
      },
      {
        title: 'EV chargers with limited parking',
        service: 'ev',
        text: "Many Southend terraces have no driveway. We look at what is realistic for your home, such as a dropped kerb, rear access or shared parking, before we recommend a charger or quote.",
      },
      {
        title: 'Emergency call-outs',
        service: 'emergency',
        text: "Power cuts, tripping circuits and burning smells in older properties need prompt attention. Our emergency service runs 24 hours a day across Southend-on-Sea.",
      },
    ],
    schemaPlaces: ['Leigh-on-Sea', 'Westcliff-on-Sea', 'Thorpe Bay', 'Prittlewell', 'Southchurch', 'Chalkwell'],
  },
};
