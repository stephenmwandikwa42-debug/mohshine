import svcWaterTank from "@/assets/svc-water-tank.svg";
import svcSofa from "@/assets/svc-sofa.webp";
import svcCarpet from "@/assets/svc-carpet.webp";
import svcPacking from "@/assets/svc-packing.webp";
import svcFurniture from "@/assets/svc-furniture.webp";
import svcApartment from "@/assets/svc-apartment.webp";
import svcMattress from "@/assets/svc-mattress.svg";
import svcVehicle from "@/assets/svc-vehicle.svg";
import pestCockroach from "@/assets/pest-cockroach.svg";
import pestBedbug from "@/assets/pest-bedbug.svg";
import pestTermite from "@/assets/pest-termite.svg";
import pestRat from "@/assets/pest-rat.svg";
import pestRodents from "@/assets/pest-rodents.svg";
import pestMosquito from "@/assets/pest-mosquito.svg";
import pestAnt from "@/assets/pest-ant.svg";
import pestFly from "@/assets/pest-fly.svg";
import pestFlea from "@/assets/pest-flea.svg";
import heroDomestic from "@/assets/hero-domestic.webp";
import heroCommercial from "@/assets/hero-commercial.webp";
import heroHome from "@/assets/hero-home.webp";
import heroAbout from "@/assets/hero-about.webp";
import heroCleaning from "@/assets/hero-cleaning.webp";
import heroIndustrial from "@/assets/hero-industrial.webp";
import heroPostConstruction from "@/assets/hero-postconstruction.webp";
import heroSpecialist from "@/assets/hero-specialist.webp";
import heroFumigation from "@/assets/hero-fumigation.webp";
import heroProducts from "@/assets/hero-products.webp";
import heroStaffing from "@/assets/hero-staffing.webp";
import heroMovers from "@/assets/hero-movers.webp";
import heroIndustries from "@/assets/hero-industries.webp";
import heroOurWork from "@/assets/hero-our-work.webp";
import heroContact from "@/assets/hero-contact.webp";
import heroQuote from "@/assets/hero-quote.webp";
import heroBlog from "@/assets/hero-blog.webp";

import indResidential from "@/assets/ind-residential.webp";
import indOffices from "@/assets/ind-offices.webp";
import indFactories from "@/assets/ind-factories.webp";
import indWarehouses from "@/assets/ind-warehouses.webp";
import indConstruction from "@/assets/ind-construction.webp";
import indSchools from "@/assets/ind-schools.webp";
import indHospitality from "@/assets/ind-hospitality.webp";
import indProperty from "@/assets/ind-property.webp";

import prodLiquidSoap from "@/assets/prod-liquid-soap.webp";
import prodDisinfectant from "@/assets/prod-disinfectant.webp";
import prodHygiene from "@/assets/prod-hygiene.webp";
import prodIndustrial from "@/assets/prod-industrial.webp";

import placeApartments from "@/assets/place-apartments.webp";
import placeRestaurants from "@/assets/place-restaurants.webp";
import placeInstitutions from "@/assets/place-institutions.webp";
import placeCommercialBuilding from "@/assets/place-commercial-building.webp";

export type Picture = { src: string; alt: string };

export const heroImages = {
  home: {
    src: heroHome,
    alt: "Cleaning crew at work outside a modern Nairobi office block",
  },
  about: {
    src: heroAbout,
    alt: "MOH SHINE cleaning team standing with their equipment",
  },
  cleaning: {
    src: heroCleaning,
    alt: "Cleaners mopping the tiled lobby of a commercial building in Nairobi",
  },
  domestic: {
    src: placeApartments,
    alt: "Cleaner mopping the corridor of an apartment block",
  },
  commercial: {
    src: indOffices,
    alt: "Cleaner wiping desks in a bright open-plan office",
  },
  industrial: {
    src: heroIndustrial,
    alt: "Worker operating a floor scrubbing machine on a warehouse floor",
  },
  postConstruction: {
    src: heroPostConstruction,
    alt: "Cleaners in hard hats removing construction dust from a new apartment",
  },
  specialist: {
    src: heroSpecialist,
    alt: "Technician deep cleaning a sofa and carpet with an extraction machine",
  },
  fumigation: {
    src: heroFumigation,
    alt: "Pest control technician in protective clothing spraying a kitchen",
  },
  products: {
    src: heroProducts,
    alt: "Shelves of cleaning detergents and hygiene supplies in a store",
  },
  staffing: {
    src: heroStaffing,
    alt: "Supervisor briefing a group of cleaning staff in a corridor",
  },
  movers: {
    src: heroMovers,
    alt: "Moving crew loading wrapped furniture into a truck outside an apartment block",
  },
  industries: {
    src: heroIndustries,
    alt: "Cleaner mopping a school corridor",
  },
  ourWork: {
    src: heroOurWork,
    alt: "Freshly cleaned office reception with a gleaming tiled floor",
  },
  contact: {
    src: heroContact,
    alt: "Office staff member taking a customer call at a desk",
  },
  quote: {
    src: heroQuote,
    alt: "Supervisor taking notes on a clipboard during a site visit",
  },
  blog: {
    src: heroBlog,
    alt: "Cleaning cloths, brushes and spray bottles laid out on a table",
  },
} satisfies Record<string, Picture>;

/** Photo for each service, keyed by the service route. */
export const serviceImages: Record<string, Picture> = {
  "/cleaning/domestic": heroImages.domestic,
  "/cleaning/commercial": heroImages.commercial,
  "/cleaning/industrial": heroImages.industrial,
  "/cleaning/post-construction": heroImages.postConstruction,
  "/cleaning/specialist": heroImages.specialist,
  "/fumigation": heroImages.fumigation,
  "/products": heroImages.products,
  "/staffing": heroImages.staffing,
  "/movers": heroImages.movers,
  "/cleaning": heroImages.cleaning,
};

/** Photo for each industry block, keyed by the block title. */
export const industryImages: Record<string, Picture> = {
  Residential: { src: indResidential, alt: "Cleaner sweeping the driveway of a Nairobi home" },
  Offices: { src: indOffices, alt: "Cleaner wiping desks in a bright open-plan office" },
  Factories: { src: indFactories, alt: "Worker washing down the floor of a production facility" },
  Warehouses: { src: indWarehouses, alt: "Worker sweeping an aisle between warehouse racking" },
  Construction: {
    src: indConstruction,
    alt: "Apartment building under construction with scaffolding",
  },
  "Property Management": {
    src: indProperty,
    alt: "Caretaker cleaning the courtyard of a residential apartment block",
  },
  "Property Managers": {
    src: indProperty,
    alt: "Caretaker cleaning the courtyard of a residential apartment block",
  },
  Hospitality: { src: indHospitality, alt: "Staff member wiping tables in a hotel restaurant" },
  Education: { src: indSchools, alt: "Cleaner mopping a classroom floor" },
  Schools: { src: indSchools, alt: "Cleaner mopping a classroom floor" },
};

/** Photo for each product category, keyed by the category title. */
export const productImages: Record<string, Picture> = {
  "Multipurpose Cleaner": {
    src: prodDisinfectant,
    alt: "Containers of multipurpose cleaner with a mop and bucket",
  },
  "Dishwashing Liquid": { src: prodLiquidSoap, alt: "Bottles of dishwashing liquid" },
  "Hand Wash": { src: prodLiquidSoap, alt: "Bottles of liquid hand wash" },
  "Floor Cleaner": {
    src: prodDisinfectant,
    alt: "Floor cleaner containers beside a mop and bucket",
  },
  "Toilet Cleaner": { src: prodHygiene, alt: "Washroom hygiene supplies on a shelf" },
  "Glass Cleaner": { src: prodLiquidSoap, alt: "Spray bottles of glass cleaner" },
  Degreaser: { src: prodIndustrial, alt: "Drums of heavy duty degreaser in a store room" },
  Disinfectant: { src: prodDisinfectant, alt: "Containers of disinfectant on a tiled floor" },
  "Laundry Products": { src: prodLiquidSoap, alt: "Containers of laundry cleaning liquid" },
  "Heavy-Duty Cleaner": {
    src: prodIndustrial,
    alt: "Industrial cleaning chemicals stored in drums",
  },
  "Heavy-Duty Cleaning Products": {
    src: prodIndustrial,
    alt: "Industrial cleaning chemicals stored in drums",
  },
  "Washroom Hygiene": {
    src: prodHygiene,
    alt: "Toilet rolls, paper towels and dispensers on a shelf",
  },
};

/** Photo for each stored product, keyed by its image key in the database. */
export const productImageByKey: Record<string, Picture> = {
  "liquid-soap": { src: prodLiquidSoap, alt: "Bottles of cleaning liquid soap" },
  disinfectant: { src: prodDisinfectant, alt: "Containers of disinfectant on a tiled floor" },
  hygiene: { src: prodHygiene, alt: "Washroom hygiene supplies on a shelf" },
  industrial: { src: prodIndustrial, alt: "Industrial cleaning chemicals stored in drums" },
};

/** Photo for each type of premises, keyed by the place name. */
export const placeImages: Record<string, Picture> = {
  Offices: { src: indOffices, alt: "Cleaner wiping desks in a bright open-plan office" },
  Apartments: { src: placeApartments, alt: "Cleaner mopping the corridor of an apartment block" },
  Factories: { src: indFactories, alt: "Worker washing down the floor of a production facility" },
  Warehouses: { src: indWarehouses, alt: "Worker sweeping an aisle between warehouse racking" },
  Schools: { src: indSchools, alt: "Cleaner mopping a classroom floor" },
  Hotels: { src: indHospitality, alt: "Staff member wiping tables in a hotel restaurant" },
  Restaurants: { src: placeRestaurants, alt: "Cleaning staff wiping tables in a restaurant" },
  "Construction Sites": {
    src: indConstruction,
    alt: "Apartment building under construction with scaffolding",
  },
  Institutions: { src: placeInstitutions, alt: "Cleaners working in an institution hallway" },
  "Commercial Buildings": {
    src: placeCommercialBuilding,
    alt: "Cleaner polishing the glass entrance of a commercial building",
  },
};

/** Best photo for a stored product: its own upload first, then by name, then by its image key. */
export function productPicture(product: {
  name: string;
  image_key: string;
  image_url: string | null;
}): Picture {
  if (product.image_url) return { src: product.image_url, alt: product.name };
  return (
    productImages[product.name] ??
    productImageByKey[product.image_key] ?? { src: prodHygiene, alt: "Cleaning products" }
  );
}

/** Drawing for each pest, keyed by the name used on the site. */
export const pestImages: Record<string, Picture> = {
  Cockroaches: { src: pestCockroach, alt: "Drawing of a cockroach" },
  Bedbugs: { src: pestBedbug, alt: "Drawing of a bedbug" },
  Rodents: { src: pestRodents, alt: "Drawing of a rat and a mouse" },
  Rats: { src: pestRat, alt: "Drawing of a rat" },
  Termites: { src: pestTermite, alt: "Drawing of a termite on damaged wood" },
  Ants: { src: pestAnt, alt: "Drawing of an ant" },
  Flies: { src: pestFly, alt: "Drawing of a fly" },
  Mosquitoes: { src: pestMosquito, alt: "Drawing of a mosquito" },
  Fleas: { src: pestFlea, alt: "Drawing of a flea" },
};

const livingRoom = { src: heroDomestic, alt: "Cleaner sweeping a tiled living room beside a sofa" };
const classroomOffice = { src: heroCommercial, alt: "Team cleaning desks and floors in an office" };
const packing = { src: svcPacking, alt: "Movers wheeling wrapped boxes on a trolley" };
const apartment = { src: svcApartment, alt: "Movers loading a truck outside an apartment block" };

/** Photo for the card of each single service, keyed by its address. */
const serviceCards: Record<string, Picture> = {
  "office-cleaning": heroImages.commercial,
  "sofa-set-cleaning": { src: svcSofa, alt: "Cleaner brushing foam into a sofa" },
  "carpet-cleaning": { src: svcCarpet, alt: "Machine and brush cleaning a patterned carpet" },
  "post-construction-cleaning": heroImages.postConstruction,
  "steam-cleaning": heroImages.specialist,
  "sanitary-bins": { src: prodHygiene, alt: "Washroom hygiene supplies on a shelf" },
  "garbage-collection": industryImages["Property Managers"]!,
  "mattress-cleaning": { src: svcMattress, alt: "Drawing of a mattress being cleaned" },
  "vehicle-interior-cleaning": { src: svcVehicle, alt: "Drawing of a freshly cleaned car" },
  "window-cleaning": placeImages["Commercial Buildings"]!,
  "bedbug-treatment": pestImages["Bedbugs"]!,
  "cockroach-treatment": pestImages["Cockroaches"]!,
  "termite-treatment": pestImages["Termites"]!,
  "rat-control": pestImages["Rats"]!,
  "mosquito-control": pestImages["Mosquitoes"]!,
  "rodent-control": pestImages["Rodents"]!,
  "other-pest-control": heroImages.fumigation,
  "house-moving": heroImages.movers,
  "apartment-moving": apartment,
  "packing-unpacking": packing,
  "furniture-moving": { src: svcFurniture, alt: "Movers lifting wrapped furniture into a truck" },
  "office-relocation": heroImages.commercial,
  "warehouse-relocation": industryImages["Warehouses"]!,
  "machinery-moving": industryImages["Factories"]!,
  "business-relocation": placeImages["Commercial Buildings"]!,
};

export const servicePicture = (slug: string): Picture => serviceCards[slug] ?? heroImages.cleaning;

/** Photo for cards known by their title: packages and cleaning options. */
export const cardImages: Record<string, Picture> = {
  "Home Care Package": livingRoom,
  "Business Care Package": classroomOffice,
  "Post-Construction Package": heroImages.postConstruction,
  "Move-In Package": packing,
  "Fresh Start": apartment,
  "Complete Move": heroImages.movers,
  "Move Ready": heroImages.domestic,
  "Move, Clean & Fumigate": heroImages.fumigation,
  "Property Handover": industryImages["Construction"]!,
  "Office Care": heroImages.commercial,
  "Factory Care": industryImages["Factories"]!,
  "Routine Cleaning": heroImages.domestic,
  "Deep Cleaning": heroImages.specialist,
  "Move-In Cleaning": heroImages.ourWork,
  "Move-Out Cleaning": livingRoom,
  "Sofa Cleaning": serviceCards["sofa-set-cleaning"]!,
  "Carpet Cleaning": serviceCards["carpet-cleaning"]!,
  "Steam Cleaning": heroImages.specialist,
  "Sanitary Bins Services": serviceCards["sanitary-bins"]!,
  "Garbage Collection": serviceCards["garbage-collection"]!,
  "Mattress Cleaning": serviceCards["mattress-cleaning"]!,
  "Vehicle Interior Cleaning": serviceCards["vehicle-interior-cleaning"]!,
  "Window Cleaning": serviceCards["window-cleaning"]!,
  "Floor Scrubbing": heroImages.industrial,
  "Water Tank Cleaning": { src: svcWaterTank, alt: "Drawing of a clean water tank" },
  "Washroom Deep Cleaning": serviceCards["sanitary-bins"]!,
  "Floor Polishing": heroImages.ourWork,
  "Pressure Washing": industryImages["Factories"]!,
  "Every Week": livingRoom,
  "Every Two Weeks": heroImages.domestic,
  "Once a Month": heroImages.specialist,
};
