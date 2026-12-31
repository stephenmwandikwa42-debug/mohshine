import { createFileRoute } from "@tanstack/react-router";

import {
  CTABand,
  InfoCard,
  PageHero,
  RelatedServices,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { heroImages, placeImages } from "@/lib/images";
import { Img, useText } from "@/lib/content";

export const Route = createFileRoute("/staffing")({
  head: () => ({
    meta: [
      { title: "Staffing | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Dependable cleaning personnel supplied to offices, apartments, factories, warehouses, schools, hotels and other premises.",
      },
      { property: "og:title", content: "Staffing | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Dependable cleaning personnel supplied to offices, apartments, factories, warehouses, schools, hotels and other premises.",
      },
    ],
  }),
  component: Page,
});

const wherePlaces = [
  "Offices",
  "Apartments",
  "Factories",
  "Warehouses",
  "Schools",
  "Hotels",
  "Restaurants",
  "Construction Sites",
  "Institutions",
  "Commercial Buildings",
];

const staffingOptions = [
  {
    title: "Dedicated Cleaners",
    text: "Personnel assigned according to regular cleaning requirements.",
  },
  {
    title: "Temporary Cleaners",
    text: "Short-term personnel for temporary assignments.",
  },
  {
    title: "Relief Cleaners",
    text: "Additional support where extra personnel are required.",
  },
  {
    title: "Project Teams",
    text: "Teams assigned to specific jobs such as post-construction cleaning.",
  },
  {
    title: "Contract Teams",
    text: "Personnel supplied under longer-term cleaning arrangements.",
  },
];

const howItWorks = [
  "Tell us about the premises.",
  "Share the cleaning schedule.",
  "Indicate the approximate personnel required.",
  "We assess the workload.",
  "Personnel are assigned according to the agreed arrangement.",
  "Performance can be reviewed according to the service agreement.",
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        image={heroImages.staffing.src}
        imageAlt={heroImages.staffing.alt}
        eyebrow="Staffing"
        title="Staffing"
        intro="Cleaning personnel for organizations that need dependable cleaners without handling the entire cleaning function internally."
      />

      <Section>
        <SectionHead
          eyebrow="Where"
          title="Where We Supply Staff"
          intro="Cleaning personnel are supplied across a range of premises and property types."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wherePlaces.map((place) => {
            const image = placeImages[place];
            return (
              <div
                key={place}
                className="overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
              >
                {image ? (
                  <Img
                    src={image.src}
                    alt={image.alt}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="h-40 w-full object-cover"
                  />
                ) : null}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-foreground">{tx(place)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tx("Cleaning personnel supplied for")} {place.toLowerCase()}.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Options"
          title="Staffing Options"
          intro="Personnel arrangements are matched to the needs of the premises."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {staffingOptions.map((option) => (
            <InfoCard key={option.title} title={option.title}>
              {tx(option.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Process" title="How It Works" />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {howItWorks.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-foreground shadow-card"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {index + 1}
              </span>
              <span>{tx(step)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Commercial Cleaning",
            text: "Regular cleaning for offices and commercial premises.",
            to: "/cleaning/commercial",
          },
          {
            title: "Industrial Cleaning",
            text: "Heavy-duty cleaning for factories, warehouses and workshops.",
            to: "/cleaning/industrial",
          },
          {
            title: "Post-Construction",
            text: "Cleaning after building or renovation work, before handover.",
            to: "/cleaning/post-construction",
          },
        ]}
      />

      <CTABand
        title="Request Staff"
        text="Tell us about the premises and the cleaning schedule so we can assess the personnel required."
      />
    </>
  );
}
