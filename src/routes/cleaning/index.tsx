import { createFileRoute } from "@tanstack/react-router";

import { heroImages, serviceImages } from "@/lib/images";
import { CTABand, LinkCard, PageHero, Section, SectionHead } from "@/components/site/ui";

export const Route = createFileRoute("/cleaning/")({
  head: () => ({
    meta: [
      { title: "Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Cleaning for homes, businesses, industrial facilities and newly completed properties from MOH SHINE.",
      },
      { property: "og:title", content: "Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Cleaning for homes, businesses, industrial facilities and newly completed properties from MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const categories = [
  {
    title: "Domestic",
    text: "Cleaning for houses, apartments and rental properties, whether you need routine cleaning, deep cleaning or property preparation before moving.",
    to: "/cleaning/domestic",
  },
  {
    title: "Commercial",
    text: "Scheduled cleaning for offices, shops, institutions, apartment buildings and other commercial premises.",
    to: "/cleaning/commercial",
  },
  {
    title: "Industrial",
    text: "Heavy-duty cleaning for factories, warehouses, workshops and production facilities.",
    to: "/cleaning/industrial",
  },
  {
    title: "Post-Construction",
    text: "Detailed cleaning after building or renovation work to prepare a property for inspection, occupation or handover.",
    to: "/cleaning/post-construction",
  },
  {
    title: "Specialist Cleaning",
    text: "Cleaning that falls outside routine, commercial or industrial work and needs a specific approach.",
    to: "/cleaning/specialist",
  },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Cleaning"
        intro="Cleaning for homes, businesses, industrial facilities and newly completed properties."
        image={heroImages.cleaning.src}
        imageAlt={heroImages.cleaning.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Categories"
          title="Cleaning Services"
          intro="Choose the category that matches your property and requirements."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <LinkCard
              key={item.to}
              {...item}
              image={serviceImages[item.to]?.src}
              imageAlt={serviceImages[item.to]?.alt}
            />
          ))}
        </div>
      </Section>

      <CTABand
        title="Book Cleaning"
        text="Tell us the service, property type and location. We will respond with the next step."
      />
    </>
  );
}
