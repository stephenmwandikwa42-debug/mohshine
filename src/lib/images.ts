import heroHome from "@/assets/hero-home.jpg";
import heroAbout from "@/assets/hero-about.jpg";
import heroCleaning from "@/assets/hero-cleaning.jpg";
import heroDomestic from "@/assets/hero-domestic.jpg";
import heroCommercial from "@/assets/hero-commercial.jpg";
import heroIndustrial from "@/assets/hero-industrial.jpg";
import heroPostConstruction from "@/assets/hero-postconstruction.jpg";
import heroSpecialist from "@/assets/hero-specialist.jpg";
import heroFumigation from "@/assets/hero-fumigation.jpg";
import heroProducts from "@/assets/hero-products.jpg";
import heroStaffing from "@/assets/hero-staffing.jpg";
import heroMovers from "@/assets/hero-movers.jpg";
import heroIndustries from "@/assets/hero-industries.jpg";
import heroOurWork from "@/assets/hero-our-work.jpg";
import heroContact from "@/assets/hero-contact.jpg";
import heroQuote from "@/assets/hero-quote.jpg";
import heroBlog from "@/assets/hero-blog.jpg";

import indResidential from "@/assets/ind-residential.jpg";
import indOffices from "@/assets/ind-offices.jpg";
import indFactories from "@/assets/ind-factories.jpg";
import indWarehouses from "@/assets/ind-warehouses.jpg";
import indConstruction from "@/assets/ind-construction.jpg";
import indSchools from "@/assets/ind-schools.jpg";
import indHospitality from "@/assets/ind-hospitality.jpg";
import indProperty from "@/assets/ind-property.jpg";

import prodLiquidSoap from "@/assets/prod-liquid-soap.jpg";
import prodDisinfectant from "@/assets/prod-disinfectant.jpg";
import prodHygiene from "@/assets/prod-hygiene.jpg";
import prodIndustrial from "@/assets/prod-industrial.jpg";

import placeApartments from "@/assets/place-apartments.jpg";
import placeRestaurants from "@/assets/place-restaurants.jpg";
import placeInstitutions from "@/assets/place-institutions.jpg";
import placeCommercialBuilding from "@/assets/place-commercial-building.jpg";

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
    src: heroDomestic,
    alt: "Cleaner cleaning the living room of a Nairobi apartment",
  },
  commercial: {
    src: heroCommercial,
    alt: "Cleaners wiping desks in an office after working hours",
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
