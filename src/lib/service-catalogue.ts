import { heroImages, type Picture } from "@/lib/images";

export type ServiceCategory = "Cleaning" | "Fumigation" | "Domestic Movers" | "Industrial Movers";

export type ServiceDetail = {
  slug: string;
  category: ServiceCategory;
  title: string;
  intro: string;
  overview: string;
  includes: string[];
  quoteDetails: string[];
  image: Picture;
};

const cleaning = (entry: Omit<ServiceDetail, "category" | "image">): ServiceDetail => ({
  ...entry,
  category: "Cleaning",
  image:
    entry.slug === "office-cleaning"
      ? heroImages.commercial
      : entry.slug === "post-construction-cleaning"
        ? heroImages.postConstruction
        : heroImages.specialist,
});

const fumigation = (entry: Omit<ServiceDetail, "category" | "image">): ServiceDetail => ({
  ...entry,
  category: "Fumigation",
  image: heroImages.fumigation,
});

const moving = (
  category: "Domestic Movers" | "Industrial Movers",
  entry: Omit<ServiceDetail, "category" | "image">,
): ServiceDetail => ({ ...entry, category, image: heroImages.movers });

export const serviceCatalogue: ServiceDetail[] = [
  cleaning({
    slug: "office-cleaning",
    title: "Office Cleaning Services",
    intro:
      "Scheduled office cleaning arranged around your workplace, operating hours and agreed cleaning scope.",
    overview:
      "A clean workplace supports staff, visitors and day-to-day operations. We plan the work around the rooms, surfaces and frequency your office requires.",
    includes: [
      "Workstations and shared areas",
      "Floors and accessible surfaces",
      "Washrooms and kitchen areas",
      "Reception and meeting rooms",
      "Waste-bin emptying where agreed",
    ],
    quoteDetails: [
      "Office location and floor area",
      "Rooms and facilities to cover",
      "Preferred cleaning frequency",
      "Working hours and access arrangements",
    ],
  }),
  cleaning({
    slug: "sofa-set-cleaning",
    title: "Sofa Set Cleaning Services",
    intro: "Focused cleaning for upholstered sofa sets in homes, offices and furnished properties.",
    overview:
      "We assess the upholstery, visible staining and access before confirming the suitable cleaning approach for your sofa set.",
    includes: [
      "Upholstery inspection",
      "Surface dirt removal",
      "Focused attention to suitable stains",
      "Cleaning of accessible sofa sections",
      "Care guidance after cleaning",
    ],
    quoteDetails: [
      "Number and size of sofa pieces",
      "Upholstery material if known",
      "Photos of stains or affected areas",
      "Property location and access",
    ],
  }),
  cleaning({
    slug: "carpet-cleaning",
    title: "Carpet Cleaning Services",
    intro:
      "Carpet cleaning for homes, offices and commercial spaces, based on carpet size and condition.",
    overview:
      "The method and time required depend on the carpet type, level of dirt, staining and whether the carpet is fitted or removable.",
    includes: [
      "Pre-cleaning assessment",
      "Dust and surface-dirt removal",
      "Cleaning of agreed carpet areas",
      "Attention to suitable stains",
      "Drying and aftercare guidance",
    ],
    quoteDetails: [
      "Carpet dimensions or floor area",
      "Fitted or removable carpet",
      "Condition and visible staining",
      "Location and preferred date",
    ],
  }),
  cleaning({
    slug: "post-construction-cleaning",
    title: "Post Construction Cleaning",
    intro:
      "Detailed cleaning after building, renovation or interior work, ready for inspection, occupation or handover.",
    overview:
      "Post-construction cleaning removes dust and residue from finished spaces without replacing specialist building or repair work.",
    includes: [
      "Construction dust removal",
      "Floors and finished surfaces",
      "Windows and accessible glass",
      "Fittings, kitchens and washrooms",
      "Final presentation cleaning",
    ],
    quoteDetails: [
      "Property type and size",
      "Stage of construction work",
      "Site photos or visit",
      "Handover date and access conditions",
    ],
  }),
  cleaning({
    slug: "steam-cleaning",
    title: "Steam Cleaning Services",
    intro: "Steam cleaning for suitable surfaces and upholstered items that need deeper attention.",
    overview:
      "We first confirm whether the material and condition are suitable for steam cleaning, then agree on the exact items or areas to treat.",
    includes: [
      "Suitability assessment",
      "Treatment of agreed surfaces",
      "Focused work on high-use areas",
      "Controlled cleaning process",
      "Drying guidance",
    ],
    quoteDetails: [
      "Items or surfaces to clean",
      "Material if known",
      "Size and condition",
      "Property location",
    ],
  }),
  cleaning({
    slug: "sanitary-bins",
    title: "Sanitary Bins Services",
    intro:
      "Sanitary-bin support for workplace and commercial washrooms, arranged to suit the premises.",
    overview:
      "We agree on the number of facilities, required units and servicing schedule before confirming the service arrangement.",
    includes: [
      "Washroom needs assessment",
      "Agreed sanitary-bin provision",
      "Planned servicing schedule",
      "Discreet handling",
      "Service review when requirements change",
    ],
    quoteDetails: [
      "Premises type and location",
      "Number of washrooms",
      "Estimated number of units",
      "Preferred servicing frequency",
    ],
  }),
  cleaning({
    slug: "garbage-collection",
    title: "Garbage Collection Services",
    intro:
      "Planned waste collection for residential and commercial properties within an agreed scope.",
    overview:
      "Collection requirements vary by waste type, volume, access and frequency. We assess these details before confirming availability and arrangements.",
    includes: [
      "Waste-volume assessment",
      "Agreed collection schedule",
      "Collection from designated areas",
      "Loading and removal",
      "Review of changing requirements",
    ],
    quoteDetails: [
      "Waste type and estimated volume",
      "Collection location",
      "Required frequency",
      "Access and loading conditions",
    ],
  }),
  cleaning({
    slug: "mattress-cleaning",
    title: "Mattress Cleaning Services",
    intro:
      "Focused mattress cleaning for homes, accommodation facilities and furnished properties.",
    overview:
      "We assess mattress size, material, condition and staining before agreeing on a suitable cleaning process.",
    includes: [
      "Mattress inspection",
      "Surface dust and dirt removal",
      "Cleaning of agreed surfaces",
      "Attention to suitable stains",
      "Drying guidance",
    ],
    quoteDetails: [
      "Number and size of mattresses",
      "Condition and visible staining",
      "Property location",
      "Preferred service date",
    ],
  }),
  cleaning({
    slug: "vehicle-interior-cleaning",
    title: "Vehicle Interior Cleaning Services",
    intro:
      "Detailed cleaning of suitable seats, carpets and interior surfaces for private and business vehicles.",
    overview:
      "The scope depends on vehicle size, upholstery, interior condition and the areas requiring focused attention.",
    includes: [
      "Interior condition assessment",
      "Seats and suitable upholstery",
      "Carpets and floor areas",
      "Accessible interior surfaces",
      "Focused cleaning of agreed areas",
    ],
    quoteDetails: [
      "Vehicle type and number",
      "Upholstery material if known",
      "Interior condition",
      "Service location",
    ],
  }),
  cleaning({
    slug: "window-cleaning",
    title: "Window Cleaning Services",
    intro:
      "Cleaning for accessible windows and glass surfaces in residential and commercial properties.",
    overview:
      "We confirm the number, height, access and condition of windows before determining the safe and suitable scope.",
    includes: [
      "Accessible interior glass",
      "Accessible exterior glass",
      "Frames and sills where agreed",
      "Spot and dirt removal",
      "Final glass inspection",
    ],
    quoteDetails: [
      "Number and approximate size of windows",
      "Building height and access",
      "Interior, exterior or both",
      "Property location",
    ],
  }),

  fumigation({
    slug: "bedbug-treatment",
    title: "Bedbug Treatment",
    intro:
      "Inspection and treatment planning for bedbug activity around beds, mattresses, furniture and sleeping areas.",
    overview:
      "Bedbug work begins with identifying affected rooms and likely hiding areas. Preparation and follow-up requirements are confirmed before treatment.",
    includes: [
      "Affected-room inspection",
      "Identification of likely hiding areas",
      "Treatment of the agreed scope",
      "Preparation instructions",
      "Follow-up guidance",
    ],
    quoteDetails: [
      "Number of affected rooms",
      "When activity was first noticed",
      "Previous treatment if any",
      "Property location",
    ],
  }),
  fumigation({
    slug: "cockroach-treatment",
    title: "Cockroach Treatment",
    intro:
      "Targeted pest-control support for cockroach activity in kitchens, cupboards, drains and storage areas.",
    overview:
      "Inspection helps identify activity, access points and conditions that may support recurring cockroach problems.",
    includes: [
      "Inspection of affected areas",
      "Treatment planning",
      "Application within the agreed scope",
      "Hygiene and prevention guidance",
      "Follow-up advice",
    ],
    quoteDetails: [
      "Property type and size",
      "Most affected areas",
      "Extent and duration of activity",
      "Food-handling areas present",
    ],
  }),
  fumigation({
    slug: "termite-treatment",
    title: "Termite Treatment",
    intro:
      "Inspection-led termite treatment for affected property areas and suspected structural pest activity.",
    overview:
      "Termite problems require an assessment of visible signs, affected materials and the property before a treatment approach can be recommended.",
    includes: [
      "Inspection of visible activity",
      "Assessment of affected areas",
      "Treatment recommendation",
      "Agreed pest-control work",
      "Preventive guidance",
    ],
    quoteDetails: [
      "Property type and location",
      "Visible signs and affected areas",
      "Building stage or age",
      "Photos or site-visit availability",
    ],
  }),
  fumigation({
    slug: "rat-control",
    title: "Rat Control",
    intro:
      "Rat-control assessment and treatment for homes, stores, kitchens, waste areas and business premises.",
    overview:
      "We inspect signs of activity, possible access points and conditions that may be attracting or sheltering rats.",
    includes: [
      "Activity and entry-point inspection",
      "Treatment plan",
      "Control measures within scope",
      "Waste and access-point guidance",
      "Monitoring advice",
    ],
    quoteDetails: [
      "Property type",
      "Areas with visible activity",
      "Food or waste storage present",
      "Duration of the problem",
    ],
  }),
  fumigation({
    slug: "mosquito-control",
    title: "Mosquito Control",
    intro:
      "Mosquito-control support for residential and commercial properties after inspection of affected areas.",
    overview:
      "The service considers the property, surrounding conditions and likely breeding areas before treatment is planned.",
    includes: [
      "Property inspection",
      "Likely breeding-area review",
      "Treatment of agreed areas",
      "Occupant preparation advice",
      "Prevention guidance",
    ],
    quoteDetails: [
      "Property size and type",
      "Indoor or outdoor activity",
      "Nearby standing water",
      "Preferred inspection date",
    ],
  }),
  fumigation({
    slug: "rodent-control",
    title: "Rodent Control",
    intro:
      "Rodent inspection and control for mice and other rodent activity in homes, stores, offices and warehouses.",
    overview:
      "A site assessment identifies signs, entry points, food sources and affected areas so the correct control plan can be agreed.",
    includes: [
      "Signs-of-activity inspection",
      "Entry-point assessment",
      "Control plan",
      "Measures within agreed scope",
      "Monitoring and prevention advice",
    ],
    quoteDetails: [
      "Property type and floor area",
      "Affected rooms or zones",
      "Type of signs observed",
      "Storage and waste conditions",
    ],
  }),
  fumigation({
    slug: "other-pest-control",
    title: "Other Pest Control",
    intro:
      "Inspection for ants, flies, fleas and other pest problems not covered by the main treatment categories.",
    overview:
      "Tell us what you have observed. We will confirm whether an inspection can identify the pest and an appropriate treatment approach.",
    includes: [
      "Pest identification support",
      "Affected-area inspection",
      "Treatment recommendation",
      "Agreed pest-control work",
      "Prevention and follow-up advice",
    ],
    quoteDetails: [
      "Description or photo of the pest",
      "Affected areas",
      "Duration and frequency",
      "Property type and location",
    ],
  }),

  moving("Domestic Movers", {
    slug: "house-moving",
    title: "House Moving",
    intro:
      "Organized moving support between houses, covering agreed loading, transport and unloading requirements.",
    overview:
      "We plan around household volume, access, heavy items, travel distance and your preferred moving date.",
    includes: [
      "Move requirements assessment",
      "Organized loading",
      "Transport between agreed locations",
      "Unloading at destination",
      "Optional cleaning coordination",
    ],
    quoteDetails: [
      "Pickup and destination",
      "House size and number of rooms",
      "Heavy or fragile items",
      "Preferred moving date",
    ],
  }),
  moving("Domestic Movers", {
    slug: "apartment-moving",
    title: "Apartment Moving",
    intro:
      "Moving support between apartments with planning for floors, lifts, access and loading arrangements.",
    overview:
      "Apartment moves need clear access information at both properties so the crew and transport can be planned correctly.",
    includes: [
      "Access assessment",
      "Loading at pickup",
      "Transport",
      "Unloading at destination",
      "Optional packing support",
    ],
    quoteDetails: [
      "Pickup and destination floors",
      "Lift availability",
      "Number of rooms",
      "Parking and loading access",
    ],
  }),
  moving("Domestic Movers", {
    slug: "packing-unpacking",
    title: "Packing & Unpacking",
    intro:
      "Packing and unpacking assistance arranged alongside a move or as a separate agreed service.",
    overview:
      "We confirm the number and type of belongings, packing needs and whether help is required at pickup, destination or both.",
    includes: [
      "Packing-needs assessment",
      "Packing of agreed belongings",
      "Organization for transport",
      "Unpacking of agreed items",
      "Placement guidance from the client",
    ],
    quoteDetails: [
      "Approximate volume of belongings",
      "Fragile or special items",
      "Packing, unpacking or both",
      "Dates and locations",
    ],
  }),
  moving("Domestic Movers", {
    slug: "furniture-moving",
    title: "Furniture Moving",
    intro: "Careful movement of household or office furniture between agreed locations.",
    overview:
      "Furniture size, weight, access and transport distance are assessed before confirming the crew and vehicle requirements.",
    includes: [
      "Furniture list review",
      "Access assessment",
      "Organized loading",
      "Transport",
      "Unloading at destination",
    ],
    quoteDetails: [
      "Furniture list and photos",
      "Pickup and destination",
      "Stairs or lifts",
      "Oversized or heavy pieces",
    ],
  }),
  moving("Industrial Movers", {
    slug: "office-relocation",
    title: "Office Relocation",
    intro: "Coordinated relocation of office furniture, equipment and business belongings.",
    overview:
      "We plan the move around business operations, access, inventory and the timing available at both premises.",
    includes: [
      "Relocation assessment",
      "Move sequencing",
      "Loading and transport",
      "Unloading at the new office",
      "Optional cleaning coordination",
    ],
    quoteDetails: [
      "Office size and inventory",
      "Pickup and destination",
      "Access and lift details",
      "Required relocation window",
    ],
  }),
  moving("Industrial Movers", {
    slug: "warehouse-relocation",
    title: "Warehouse Relocation",
    intro:
      "Planned movement of suitable warehouse items between facilities after a site assessment.",
    overview:
      "Warehouse moves require a clear inventory, access plan and identification of items needing specialist handling outside the standard scope.",
    includes: [
      "Site and inventory assessment",
      "Relocation sequence",
      "Loading of agreed items",
      "Transport",
      "Unloading at destination",
    ],
    quoteDetails: [
      "Facility sizes and locations",
      "Inventory type and volume",
      "Loading access",
      "Special handling requirements",
    ],
  }),
  moving("Industrial Movers", {
    slug: "machinery-moving",
    title: "Machinery Moving",
    intro: "Assessment and movement planning for suitable machinery and business equipment.",
    overview:
      "Machinery weight, dimensions, disconnection status, access and handling needs must be assessed before availability can be confirmed.",
    includes: [
      "Machinery and access assessment",
      "Handling-plan confirmation",
      "Loading of suitable equipment",
      "Transport",
      "Positioning at the destination where agreed",
    ],
    quoteDetails: [
      "Machine type, dimensions and weight",
      "Pickup and destination access",
      "Disconnection and preparation status",
      "Required moving date",
    ],
  }),
  moving("Industrial Movers", {
    slug: "business-relocation",
    title: "Business Relocation",
    intro: "Structured moving support for shops, institutions and other commercial operations.",
    overview:
      "The relocation plan is based on business inventory, operating constraints, premises access and the required completion window.",
    includes: [
      "Business-move assessment",
      "Inventory and sequence planning",
      "Loading and transport",
      "Unloading",
      "Optional cleaning support",
    ],
    quoteDetails: [
      "Business type and premises size",
      "Inventory overview",
      "Pickup and destination",
      "Preferred schedule and downtime limits",
    ],
  }),
];

export function getServiceBySlug(slug: string) {
  return serviceCatalogue.find((service) => service.slug === slug);
}

export function servicePath(slug: string) {
  return `/services/${slug}`;
}
