import { createFileRoute } from "@tanstack/react-router";

import {
  CTABand,
  InfoCard,
  PageHero,
  RelatedServices,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { heroImages } from "@/lib/images";
import { useText } from "@/lib/content";

export const Route = createFileRoute("/cleaning/specialist")({
  head: () => ({
    meta: [
      { title: "Specialist Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Specialist cleaning services from MOH SHINE, arranged around the specific surfaces and items that need attention.",
      },
      {
        property: "og:title",
        content: "Specialist Cleaning | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Specialist cleaning services from MOH SHINE, arranged around the specific surfaces and items that need attention.",
      },
    ],
  }),
  component: Page,
});

const specialistCategories = [
  {
    title: "Sofa Cleaning",
    id: "sofa-cleaning",
    text: "Cleaning of upholstered sofas to remove dirt and staining.",
  },
  {
    title: "Carpet Cleaning",
    id: "carpet-cleaning",
    text: "Cleaning of carpets to remove dirt, dust and staining.",
  },
  {
    title: "Steam Cleaning",
    id: "steam-cleaning",
    text: "Steam cleaning for suitable upholstered surfaces and areas that need deeper attention.",
  },
  {
    title: "Sanitary Bins Services",
    id: "sanitary-bins",
    text: "Supply and scheduled servicing of sanitary bins for workplace and commercial washrooms.",
  },
  {
    title: "Garbage Collection",
    id: "garbage-collection",
    text: "Planned collection and removal of waste from residential and commercial properties.",
  },
  {
    title: "Mattress Cleaning",
    id: "mattress-cleaning",
    text: "Cleaning of mattresses to remove dirt and dust.",
  },
  {
    title: "Vehicle Interior Cleaning",
    id: "vehicle-interior-cleaning",
    text: "Detailed cleaning of seats, carpets and other suitable interior vehicle surfaces.",
  },
  {
    title: "Window Cleaning",
    id: "window-cleaning",
    text: "Cleaning of windows and glass surfaces.",
  },
  {
    title: "Floor Scrubbing",
    text: "Scrubbing of floors to remove ingrained dirt.",
  },
  {
    title: "Floor Polishing",
    text: "Polishing of floors for a finished, presentable appearance.",
  },
  {
    title: "Pressure Washing",
    text: "Pressure washing of suitable exterior surfaces.",
  },
  {
    title: "Water Tank Cleaning",
    text: "Cleaning of water tanks to remove sediment and buildup.",
  },
  {
    title: "Washroom Deep Cleaning",
    text: "Detailed cleaning of washrooms beyond routine cleaning.",
  },
  {
    title: "Move-In Cleaning",
    text: "Cleaning before a client occupies a new property.",
  },
  {
    title: "Move-Out Cleaning",
    text: "Cleaning after belongings are removed and before the property is handed over.",
  },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        image={heroImages.specialist.src}
        imageAlt={heroImages.specialist.alt}
        eyebrow="Cleaning Services"
        title="Specialist Cleaning"
        intro="Specialist cleaning for specific surfaces and items, arranged separately or alongside other cleaning services."
      />

      <Section>
        <SectionHead
          eyebrow="Categories"
          title="Specialist Cleaning Services"
          intro="Ask us to confirm which of these services are available for your property before booking."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialistCategories.map((item) => (
            <div key={item.title} id={item.id} className="scroll-mt-32">
              <InfoCard title={item.title}>{tx(item.text)}</InfoCard>
            </div>
          ))}
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Domestic Cleaning",
            text: "Routine, deep, move-in and move-out cleaning for homes.",
            to: "/cleaning/domestic",
          },
          {
            title: "Commercial Cleaning",
            text: "Scheduled cleaning for offices and commercial premises.",
            to: "/cleaning/commercial",
          },
          {
            title: "Products",
            text: "Cleaning products to maintain results between visits.",
            to: "/products",
          },
        ]}
      />

      <CTABand
        title="Request Quote"
        text="Tell us which specialist cleaning service you need and we will confirm availability."
      />
    </>
  );
}
