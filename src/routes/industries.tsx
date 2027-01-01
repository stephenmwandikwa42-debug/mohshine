import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { heroImages, industryImages } from "@/lib/images";
import { Img, useText } from "@/lib/content";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Cleaning, fumigation, staffing and hygiene support for homes, offices, factories, warehouses, construction sites, property managers, hospitality and schools.",
      },
      {
        property: "og:title",
        content: "Industries We Serve | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Cleaning, fumigation, staffing and hygiene support adapted to different working environments.",
      },
    ],
  }),
  component: Page,
});

type Industry = {
  title: string;
  text: string;
  services: { label: string; to: string }[];
};

const industryBlocks: Industry[] = [
  {
    title: "Residential",
    text: "Houses, apartments and rental properties — routine and deep cleaning, pest treatment, relocation and cleaning products for the home.",
    services: [
      { label: "Domestic Cleaning", to: "/cleaning/domestic" },
      { label: "Fumigation", to: "/fumigation" },
      { label: "Movers", to: "/movers" },
      { label: "Products", to: "/products" },
    ],
  },
  {
    title: "Offices",
    text: "Scheduled cleaning arranged around working hours, on-site cleaning staff, pest control and hygiene supplies.",
    services: [
      { label: "Commercial Cleaning", to: "/cleaning/commercial" },
      { label: "Staffing", to: "/staffing" },
      { label: "Fumigation", to: "/fumigation" },
      { label: "Products", to: "/products" },
    ],
  },
  {
    title: "Factories",
    text: "Production environments where dust, grease and heavy traffic require heavy-duty cleaning and dedicated teams.",
    services: [
      { label: "Industrial Cleaning", to: "/cleaning/industrial" },
      { label: "Staffing", to: "/staffing" },
      { label: "Pest Control", to: "/fumigation" },
      { label: "Industrial Products", to: "/products" },
    ],
  },
  {
    title: "Warehouses",
    text: "Storage and logistics facilities needing floor cleaning, dust removal, rodent control and reliable cleaning personnel.",
    services: [
      { label: "Industrial Cleaning", to: "/cleaning/industrial" },
      { label: "Rodent Control", to: "/fumigation" },
      { label: "Staffing", to: "/staffing" },
      { label: "Products", to: "/products" },
    ],
  },
  {
    title: "Construction",
    text: "Sites being prepared for inspection, handover or occupation after building and interior works.",
    services: [
      { label: "Post-Construction Cleaning", to: "/cleaning/post-construction" },
      { label: "Temporary Cleaning Teams", to: "/staffing" },
      { label: "Products", to: "/products" },
      { label: "Fumigation", to: "/fumigation" },
    ],
  },
  {
    title: "Property Management",
    text: "Managed buildings needing common-area cleaning, tenant turnover cleaning and pest control across multiple units.",
    services: [
      { label: "Common-Area Cleaning", to: "/cleaning/commercial" },
      { label: "Cleaning Staff", to: "/staffing" },
      { label: "Move-In & Move-Out Cleaning", to: "/cleaning/domestic" },
      { label: "Pest Control", to: "/fumigation" },
    ],
  },
  {
    title: "Hospitality",
    text: "Hotels, restaurants and accommodation facilities where cleanliness and pest control affect guests directly.",
    services: [
      { label: "Commercial Cleaning", to: "/cleaning/commercial" },
      { label: "Fumigation", to: "/fumigation" },
      { label: "Products", to: "/products" },
      { label: "Staffing", to: "/staffing" },
    ],
  },
  {
    title: "Education",
    text: "Schools and institutions requiring daily cleaning staff, washroom hygiene and scheduled pest control.",
    services: [
      { label: "Cleaning Staff", to: "/staffing" },
      { label: "Commercial Cleaning", to: "/cleaning/commercial" },
      { label: "Fumigation", to: "/fumigation" },
      { label: "Products", to: "/products" },
    ],
  },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        image={heroImages.industries.src}
        imageAlt={heroImages.industries.alt}
        eyebrow="Industries"
        title="Industries"
        intro="Cleaning, fumigation, staffing and hygiene support adapted to different working environments."
      />

      <Section>
        <SectionHead
          eyebrow="Where We Work"
          title="Support Matched to the Environment"
          intro="Each environment has different access, timing and hygiene requirements. The services below are the ones most often combined for each sector."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {industryBlocks.map((industry) => (
            <div
              key={industry.title}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
            >
              {industryImages[industry.title] ? (
                <Img
                  src={industryImages[industry.title]!.src}
                  alt={industryImages[industry.title]!.alt}
                  width={900}
                  height={700}
                  loading="lazy"
                  className="h-52 w-full object-cover"
                />
              ) : null}
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {tx(industry.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tx(industry.text)}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {industry.services.map((service) => (
                    <li key={service.label}>
                      <Link
                        to={service.to}
                        className="inline-flex items-center gap-1.5 min-h-11 rounded-md bg-secondary px-3.5 py-1.5 text-sm font-semibold lg:min-h-0 lg:px-3 lg:text-xs text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {tx(service.label)}
                        <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTABand
        title="Not Sure Which Service You Need?"
        text="Describe your premises and what needs attention. We will advise on the right combination of services."
      />
    </>
  );
}
