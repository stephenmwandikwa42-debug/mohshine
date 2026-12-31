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

export const Route = createFileRoute("/fumigation")({
  head: () => ({
    meta: [
      { title: "Fumigation | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Pest inspection and treatment for homes, offices, restaurants, warehouses, businesses and other properties from MOH SHINE.",
      },
      { property: "og:title", content: "Fumigation | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Pest inspection and treatment for homes, offices, restaurants, warehouses, businesses and other properties from MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const pests = [
  {
    title: "Cockroaches",
    id: "cockroaches",
    text: "Often found around kitchens, cupboards, drains and food-storage areas.",
  },
  {
    title: "Bedbugs",
    id: "bedbugs",
    text: "Common around beds, mattresses, furniture and sleeping areas.",
  },
  {
    title: "Rodents",
    id: "rodents",
    text: "Rats and mice affecting homes, stores, businesses and warehouses.",
  },
  {
    title: "Rats",
    id: "rats",
    text: "Rat activity affecting kitchens, stores, waste areas and commercial premises.",
  },
  {
    title: "Termites",
    id: "termites",
    text: "Property or structural pest problems requiring inspection before treatment.",
  },
  {
    title: "Ants",
    text: "Recurring indoor or outdoor ant activity.",
  },
  {
    title: "Flies",
    text: "Recurring fly activity around food, waste or high-traffic areas.",
  },
  {
    title: "Mosquitoes",
    id: "mosquitoes",
    text: "Mosquito problems around residential or commercial properties.",
  },
  {
    title: "Fleas",
    id: "other-pests",
    text: "Infestation affecting floors, furniture, pets or occupied spaces.",
  },
];

const process = [
  { step: "01", title: "Inspection", text: "Identify the pest and affected areas." },
  {
    step: "02",
    title: "Assessment",
    text: "Determine the extent of the infestation and likely sources.",
  },
  { step: "03", title: "Plan", text: "Choose an appropriate treatment method." },
  { step: "04", title: "Treatment", text: "Carry out the agreed pest-control work." },
  {
    step: "05",
    title: "Follow-Up",
    text: "Advise whether additional treatment or preventive action is required.",
  },
];

const preparationPoints = [
  "Food storage",
  "Furniture access",
  "Occupant movement",
  "Pets",
  "Affected rooms",
  "Re-entry timing",
  "Follow-up requirements",
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="Fumigation"
        title="Fumigation"
        intro="Pest inspection and treatment for homes, offices, restaurants, warehouses, businesses and other properties."
        image={heroImages.fumigation.src}
        imageAlt={heroImages.fumigation.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Pest Selector"
          title="What Pest Are You Dealing With?"
          intro="Identifying the pest helps determine the right inspection and treatment approach."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pests.map((pest) => (
            <div key={pest.title} id={pest.id} className="scroll-mt-32">
              <InfoCard title={pest.title}>{tx(pest.text)}</InfoCard>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Process"
          title="How It Works"
          intro="Our fumigation work follows a consistent process from inspection through to follow-up."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((item) => (
            <InfoCard key={item.step} title={`${item.step} ${item.title}`}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Preparation"
          title="Before Treatment"
          intro="Preparation depends on the type of pest and treatment being carried out. The client may be advised about:"
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {preparationPoints.map((point) => (
              <li key={point} className="text-sm leading-relaxed text-foreground">
                • {tx(point)}
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {tx(
              "MOH SHINE will confirm the specific instructions relevant to the treatment being carried out at your property.",
            )}
          </p>
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Domestic Cleaning",
            text: "Cleaning for houses, apartments and rental properties.",
            to: "/cleaning/domestic",
          },
          {
            title: "Commercial Cleaning",
            text: "Scheduled cleaning for offices, shops and other commercial premises.",
            to: "/cleaning/commercial",
          },
          {
            title: "Cleaning Products",
            text: "Cleaning detergents and hygiene products for home and business use.",
            to: "/products",
          },
        ]}
      />

      <CTABand
        title="Request Treatment"
        text="Tell us about the pest problem and property so we can plan an inspection."
      />
    </>
  );
}
