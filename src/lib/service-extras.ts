import type { ServiceCategory } from "@/lib/service-catalogue";

export type ServiceExtras = {
  audience: string[];
  steps: { title: string; text: string }[];
  timing: string;
  faqs: { q: string; a: string }[];
};

const movers: ServiceExtras = {
  audience: ["Families and tenants", "Landlords and property managers", "Offices and businesses"],
  steps: [
    {
      title: "Survey",
      text: "We confirm items, access, floors and distance — on site or by video.",
    },
    {
      title: "Plan & quote",
      text: "You receive a clear scope, crew size, vehicle and moving date.",
    },
    { title: "Pack & load", text: "Items are wrapped, labelled and loaded with care." },
    {
      title: "Deliver & set up",
      text: "We unload, place items and optionally clean or fumigate the new place.",
    },
  ],
  timing: "Most local moves are completed in one day; larger relocations are scheduled in phases.",
  faqs: [
    {
      q: "Can you clean or fumigate the new house before we move in?",
      a: "Yes. Cleaning and fumigation can be booked together with the move so the property is ready on arrival.",
    },
    {
      q: "Do you supply packing materials?",
      a: "Packing materials can be included in the scope. Tell us what you need when requesting a quote.",
    },
    {
      q: "How do I get a price?",
      a: "Share the pick-up and drop-off locations, property size and moving date. We confirm the price before any work starts.",
    },
  ],
};

export const serviceExtras: Record<ServiceCategory, ServiceExtras> = {
  Cleaning: {
    audience: ["Homes and apartments", "Offices and shops", "Schools, hotels and institutions"],
    steps: [
      { title: "Request", text: "Tell us the service, location and preferred date." },
      {
        title: "Confirm scope",
        text: "We confirm the area, condition and price before work starts.",
      },
      {
        title: "Clean",
        text: "A trained team arrives with equipment and our own cleaning products.",
      },
      {
        title: "Check & hand over",
        text: "We walk through the finished work with you before leaving.",
      },
    ],
    timing:
      "Duration and drying time depend on the size and condition — we confirm both when quoting.",
    faqs: [
      {
        q: "Do you bring your own equipment and products?",
        a: "Yes. Our teams bring the equipment and use cleaning products manufactured by MOH SHINE.",
      },
      {
        q: "Do I need to be present?",
        a: "Someone should be available to give access and confirm the scope at the start and end of the job.",
      },
      {
        q: "How is the price decided?",
        a: "Pricing depends on size, condition and access. We confirm it with you before any work starts.",
      },
    ],
  },
  Fumigation: {
    audience: [
      "Homes and rentals",
      "Restaurants and food businesses",
      "Offices, warehouses and institutions",
    ],
    steps: [
      { title: "Inspect", text: "We identify the pest, the affected areas and the likely source." },
      { title: "Prepare", text: "You receive simple instructions to prepare the space safely." },
      { title: "Treat", text: "Technicians in protective gear apply the right treatment method." },
      {
        title: "Advise & follow up",
        text: "We explain re-entry time and prevention steps, and follow up where needed.",
      },
    ],
    timing:
      "Re-entry time depends on the treatment used — we tell you exactly how long before you return.",
    faqs: [
      {
        q: "Is it safe for children and pets?",
        a: "We advise on preparation and re-entry time for every treatment so people and pets stay safe.",
      },
      {
        q: "Will one treatment be enough?",
        a: "Some pests, such as bedbugs, may need a follow-up visit. We tell you during inspection.",
      },
      {
        q: "Can you treat a business without closing for long?",
        a: "Treatments can be scheduled after hours or on weekends to reduce disruption.",
      },
    ],
  },
  "Domestic Movers": movers,
  "Industrial Movers": {
    ...movers,
    audience: ["Offices and corporates", "Warehouses and factories", "Shops and institutions"],
    timing: "Business moves can be done after hours or over weekends to keep downtime low.",
  },
};

export type Package = {
  name: string;
  forWho: string;
  includes: string[];
  slug: string;
};

export const packages: Package[] = [
  {
    name: "Home Care Package",
    forWho: "Houses and apartments",
    includes: ["Deep house cleaning", "Sofa & carpet cleaning", "Optional fumigation"],
    slug: "sofa-set-cleaning",
  },
  {
    name: "Business Care Package",
    forWho: "Offices and shops",
    includes: ["Scheduled office cleaning", "Sanitary bins", "Quarterly pest control"],
    slug: "office-cleaning",
  },
  {
    name: "Post-Construction Package",
    forWho: "New builds and renovations",
    includes: ["Post-construction cleaning", "Window cleaning", "Debris & garbage removal"],
    slug: "post-construction-cleaning",
  },
  {
    name: "Move-In Package",
    forWho: "Families and businesses moving",
    includes: ["Packing & moving", "Clean the new place", "Fumigate before move-in"],
    slug: "house-moving",
  },
];

export const finder = [
  {
    label: "My home",
    options: ["sofa-set-cleaning", "carpet-cleaning", "mattress-cleaning", "window-cleaning"],
  },
  {
    label: "My business",
    options: ["office-cleaning", "sanitary-bins", "garbage-collection", "steam-cleaning"],
  },
  {
    label: "Pests",
    options: ["bedbug-treatment", "cockroach-treatment", "termite-treatment", "rat-control"],
  },
  {
    label: "Moving",
    options: ["house-moving", "apartment-moving", "office-relocation", "warehouse-relocation"],
  },
];
