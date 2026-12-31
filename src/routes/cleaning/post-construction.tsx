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

export const Route = createFileRoute("/cleaning/post-construction")({
  head: () => ({
    meta: [
      { title: "Post-Construction Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Post-construction cleaning for newly built, renovated or refurbished properties before inspection, occupation or handover.",
      },
      {
        property: "og:title",
        content: "Post-Construction Cleaning | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Post-construction cleaning for newly built, renovated or refurbished properties before inspection, occupation or handover.",
      },
    ],
  }),
  component: Page,
});

const removedItems = [
  "Dust",
  "Construction debris",
  "Paint marks where safely removable",
  "Cement residue where safely removable",
  "Packaging waste",
  "Surface dirt",
];

const coverage = [
  "Floors",
  "Tiles",
  "Windows",
  "Glass",
  "Doors",
  "Cabinetry",
  "Bathrooms",
  "Kitchens",
  "Balconies",
  "Staircases",
  "Fittings",
  "Finished surfaces",
];

const stages = [
  {
    title: "Initial Clean",
    text: "Removal of loose waste, dust and accessible debris.",
  },
  {
    title: "Detailed Clean",
    text: "Cleaning floors, windows, fittings, kitchens, washrooms and finished surfaces.",
  },
  {
    title: "Final Clean",
    text: "Final dust removal and presentation cleaning before inspection or occupation.",
  },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        image={heroImages.postConstruction.src}
        imageAlt={heroImages.postConstruction.alt}
        eyebrow="Cleaning Services"
        title="Post-Construction"
        intro="Cleaning for newly built, renovated or refurbished properties before inspection, occupation or handover."
      />

      <Section>
        <SectionHead
          eyebrow="Scope"
          title="What We Remove"
          intro="Construction and renovation work leaves behind waste that needs to be cleared before a property is ready."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <ul className="grid gap-2.5">
            {removedItems.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-foreground">
                • {tx(item)}
              </li>
            ))}
          </ul>
          <div>
            <p className="text-sm font-semibold text-foreground">{tx("Cleaning may cover:")}</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {coverage.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                  • {tx(item)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead eyebrow="Process" title="Cleaning Stages" />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {stages.map((stage) => (
            <InfoCard key={stage.title} title={stage.title}>
              {tx(stage.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Staffing",
            text: "Trained cleaning staff supplied for ongoing site needs.",
            to: "/staffing",
          },
          {
            title: "Fumigation",
            text: "Pest inspection and treatment for homes and businesses.",
            to: "/fumigation",
          },
          {
            title: "Movers",
            text: "Moving support for homes and offices.",
            to: "/movers",
          },
          {
            title: "Products",
            text: "Cleaning products and supplies.",
            to: "/products",
          },
        ]}
      />

      <CTABand
        title="Request Site Visit"
        text="Tell us about the property and handover date and we will arrange a site visit."
      />
    </>
  );
}
