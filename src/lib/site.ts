export const site = {
  name: "Moh-Shine Cleaners Movers & Fumigation",
  shortName: "MOH SHINE",
  tagline: "Our Reputation Is Spotless.",
  phoneDisplay: "+254 712 691163",
  phoneHref: "tel:+254712691163",
  whatsappNumber: "254712691163",
  whatsappHref: "https://wa.me/254712691163",
  emailDisplay: "Email address to be confirmed",
  emailHref: "",
  addressDisplay: "Office address to be confirmed",
  hours: [
    { day: "Monday – Friday", time: "Hours to be confirmed" },
    { day: "Saturday", time: "Hours to be confirmed" },
    { day: "Sunday & public holidays", time: "By arrangement" },
  ],
  serviceStrip: "Cleaning • Fumigation • Products • Staffing • Movers",
} as const;

export function whatsappLink(message: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export type NavItem = {
  label: string;
  to: string;
  params?: { slug: string };
  hash?: string;
  columns?: 1 | 2;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Cleaning",
    to: "/cleaning",
    columns: 2,
    children: [
      {
        label: "Office Cleaning Services",
        to: "/services/$slug",
        params: { slug: "office-cleaning" },
      },
      {
        label: "Sofa Set Cleaning Services",
        to: "/services/$slug",
        params: { slug: "sofa-set-cleaning" },
      },
      {
        label: "Carpet Cleaning Services",
        to: "/services/$slug",
        params: { slug: "carpet-cleaning" },
      },
      {
        label: "Post Construction Cleaning",
        to: "/services/$slug",
        params: { slug: "post-construction-cleaning" },
      },
      {
        label: "Steam Cleaning Services",
        to: "/services/$slug",
        params: { slug: "steam-cleaning" },
      },
      { label: "Sanitary Bins Services", to: "/services/$slug", params: { slug: "sanitary-bins" } },
      {
        label: "Garbage Collection Services",
        to: "/services/$slug",
        params: { slug: "garbage-collection" },
      },
      {
        label: "Mattress Cleaning Services",
        to: "/services/$slug",
        params: { slug: "mattress-cleaning" },
      },
      {
        label: "Vehicle Interior Cleaning Services",
        to: "/services/$slug",
        params: { slug: "vehicle-interior-cleaning" },
      },
      {
        label: "Window Cleaning Services",
        to: "/services/$slug",
        params: { slug: "window-cleaning" },
      },
      { label: "Regular Cleaning Plans", to: "/plans" },
      { label: "Price Estimate", to: "/estimate" },
    ],
  },
  {
    label: "Fumigation",
    to: "/fumigation",
    children: [
      { label: "Bedbugs", to: "/services/$slug", params: { slug: "bedbug-treatment" } },
      { label: "Cockroaches", to: "/services/$slug", params: { slug: "cockroach-treatment" } },
      { label: "Termites", to: "/services/$slug", params: { slug: "termite-treatment" } },
      { label: "Rats", to: "/services/$slug", params: { slug: "rat-control" } },
      { label: "Mosquitoes", to: "/services/$slug", params: { slug: "mosquito-control" } },
      { label: "Rodents", to: "/services/$slug", params: { slug: "rodent-control" } },
      {
        label: "Other Pest Control",
        to: "/services/$slug",
        params: { slug: "other-pest-control" },
      },
    ],
  },
  {
    label: "Movers",
    to: "/movers",
    children: [
      {
        label: "Domestic Movers",
        to: "/movers",
        hash: "domestic-movers",
        children: [
          { label: "House Moving", to: "/services/$slug", params: { slug: "house-moving" } },
          {
            label: "Apartment Moving",
            to: "/services/$slug",
            params: { slug: "apartment-moving" },
          },
          {
            label: "Packing & Unpacking",
            to: "/services/$slug",
            params: { slug: "packing-unpacking" },
          },
          {
            label: "Furniture Moving",
            to: "/services/$slug",
            params: { slug: "furniture-moving" },
          },
        ],
      },
      {
        label: "Industrial Movers",
        to: "/movers",
        hash: "industrial-movers",
        children: [
          {
            label: "Office Relocation",
            to: "/services/$slug",
            params: { slug: "office-relocation" },
          },
          {
            label: "Warehouse Relocation",
            to: "/services/$slug",
            params: { slug: "warehouse-relocation" },
          },
          {
            label: "Machinery Moving",
            to: "/services/$slug",
            params: { slug: "machinery-moving" },
          },
          {
            label: "Business Relocation",
            to: "/services/$slug",
            params: { slug: "business-relocation" },
          },
        ],
      },
      { label: "Moving Checklist", to: "/moving-checklist" },
    ],
  },
  { label: "Products", to: "/products" },
  {
    label: "Contact",
    to: "/contact",
    children: [
      { label: "Contact Us", to: "/contact" },
      { label: "Track a Booking", to: "/track" },
      { label: "Areas We Serve", to: "/areas" },
      { label: "Tell a Friend", to: "/refer" },
    ],
  },
];

export type ServiceEntry = {
  title: string;
  to: string;
  text: string;
  cta: string;
};

export const services: ServiceEntry[] = [
  {
    title: "Domestic Cleaning",
    to: "/cleaning/domestic",
    text: "Cleaning for houses, apartments and rental properties, including routine cleaning, deep cleaning, move-in cleaning and move-out cleaning.",
    cta: "View Service",
  },
  {
    title: "Commercial Cleaning",
    to: "/cleaning/commercial",
    text: "Scheduled cleaning for offices, shops, institutions, apartment buildings and other commercial premises.",
    cta: "View Service",
  },
  {
    title: "Industrial Cleaning",
    to: "/cleaning/industrial",
    text: "Heavy-duty cleaning for factories, warehouses, workshops and production facilities where ordinary cleaning methods are not enough.",
    cta: "View Service",
  },
  {
    title: "Post-Construction",
    to: "/cleaning/post-construction",
    text: "Detailed cleaning after construction, renovation or interior works to prepare the property for inspection, occupation or handover.",
    cta: "View Service",
  },
  {
    title: "Fumigation",
    to: "/fumigation",
    text: "Inspection and treatment of pest problems affecting homes, businesses, restaurants, offices, warehouses and other properties.",
    cta: "View Service",
  },
  {
    title: "Cleaning Products",
    to: "/products",
    text: "Cleaning detergents and hygiene products manufactured and supplied for home, commercial and industrial use.",
    cta: "View Products",
  },
  {
    title: "Cleaning Staff",
    to: "/staffing",
    text: "Cleaning personnel supplied to businesses, apartments, institutions, factories and projects that require dependable cleaners.",
    cta: "View Staffing",
  },
  {
    title: "Movers",
    to: "/movers",
    text: "Residential and commercial relocation covering loading, transport, unloading and optional cleaning or fumigation.",
    cta: "View Movers",
  },
];

export const industries = [
  {
    title: "Residential",
    text: "Cleaning, moving, fumigation and cleaning products for houses and apartments.",
  },
  {
    title: "Offices",
    text: "Routine cleaning, cleaners, pest control and hygiene supplies.",
  },
  {
    title: "Factories",
    text: "Industrial cleaning, staffing, pest management and heavy-duty cleaning products.",
  },
  {
    title: "Warehouses",
    text: "Cleaning, pest control and cleaning personnel for storage and logistics facilities.",
  },
  {
    title: "Construction",
    text: "Post-construction cleaning, temporary cleaning teams and final property preparation.",
  },
  {
    title: "Schools",
    text: "Cleaning staff, scheduled cleaning, washroom hygiene and pest control.",
  },
  {
    title: "Hospitality",
    text: "Cleaning and pest-control support for hotels, restaurants and accommodation facilities.",
  },
  {
    title: "Property Managers",
    text: "Cleaning, staffing, fumigation and turnover cleaning for managed properties.",
  },
];
