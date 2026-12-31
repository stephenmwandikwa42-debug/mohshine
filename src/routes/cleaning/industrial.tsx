import { createFileRoute } from "@tanstack/react-router";

import { heroImages } from "@/lib/images";
import {
  CTABand,
  InfoCard,
  PageHero,
  RelatedServices,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { useText } from "@/lib/content";

export const Route = createFileRoute("/cleaning/industrial")({
  head: () => ({
    meta: [
      { title: "Industrial Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Heavy-duty industrial cleaning for factories, warehouses, workshops and production facilities from MOH SHINE.",
      },
      {
        property: "og:title",
        content: "Industrial Cleaning | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Heavy-duty industrial cleaning for factories, warehouses, workshops and production facilities from MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const whatWeHandle = [
  {
    title: "Industrial Floors",
    text: "Cleaning of floors affected by dirt, dust and suitable residues.",
  },
  {
    title: "Grease Areas",
    text: "Targeted cleaning where oils and grease accumulate.",
  },
  {
    title: "Warehouses",
    text: "Cleaning of floors, accessible surfaces, loading areas and surrounding spaces.",
  },
  {
    title: "Production Areas",
    text: "Cleaning arranged around operational and access requirements.",
  },
  {
    title: "Workshops",
    text: "Cleaning of working environments exposed to mechanical and technical activities.",
  },
  {
    title: "High-Dust Areas",
    text: "Removal of accumulated dust from accessible surfaces and structures.",
  },
];

const assessmentPoints = [
  "Facility size",
  "Surface types",
  "Dirt or residue",
  "Access",
  "Required equipment",
  "Team size",
  "Cleaning products",
  "Operating hours",
  "Safety requirements",
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="Cleaning Services"
        title="Industrial Cleaning"
        intro="Heavy-duty cleaning for factories, warehouses, workshops and production facilities where dust, grease and heavy traffic require a more intensive approach."
        image={heroImages.industrial.src}
        imageAlt={heroImages.industrial.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Scope"
          title="What We Handle"
          intro="Industrial sites bring their own conditions. Our teams work around dust, grease and heavy traffic across the following areas."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeHandle.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Planning"
          title="Site Assessment"
          intro="Industrial cleaning should be planned according to the actual facility."
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {tx(
              "Before larger assignments, MOH SHINE should assess the site to confirm the right team, equipment and schedule for the work.",
            )}
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {assessmentPoints.map((point) => (
              <li key={point} className="text-sm leading-relaxed text-foreground">
                • {tx(point)}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Commercial Cleaning",
            text: "Regular cleaning for offices and commercial premises.",
            to: "/cleaning/commercial",
          },
          {
            title: "Post-Construction",
            text: "Cleaning after building or renovation work, before handover.",
            to: "/cleaning/post-construction",
          },
          {
            title: "Staffing",
            text: "Trained cleaning staff supplied for ongoing site needs.",
            to: "/staffing",
          },
        ]}
      />

      <CTABand
        title="Request Site Visit"
        text="Tell us about your facility and we will assess it before quoting."
      />
    </>
  );
}
