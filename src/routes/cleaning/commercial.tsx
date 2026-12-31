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

export const Route = createFileRoute("/cleaning/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Scheduled commercial cleaning for offices, shops, institutions and commercial premises from MOH SHINE.",
      },
      {
        property: "og:title",
        content: "Commercial Cleaning | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Scheduled commercial cleaning for offices, shops, institutions and commercial premises from MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const whatWeClean = [
  {
    title: "Reception",
    text: "Keep customer-facing areas clean and presentable.",
  },
  {
    title: "Workstations",
    text: "Routine cleaning of desks and surrounding areas according to the agreed scope.",
  },
  {
    title: "Meeting Rooms",
    text: "Tables, floors and frequently used surfaces.",
  },
  {
    title: "Washrooms",
    text: "Cleaning and sanitation of toilets, sinks, floors and common touchpoints.",
  },
  {
    title: "Kitchenettes",
    text: "Cleaning of sinks, counters and accessible surfaces.",
  },
  {
    title: "Common Areas",
    text: "Entrances, corridors, staircases, lifts and shared spaces.",
  },
];

const schedules = [
  "Daily",
  "Selected Days",
  "Weekly",
  "Periodic Deep Cleaning",
  "Temporary Cleaning",
  "Long-Term Contract",
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="Cleaning Services"
        title="Commercial Cleaning"
        intro="Scheduled cleaning for offices, shops, institutions and commercial premises that need consistent cleaning without interfering with normal operations."
        image={heroImages.commercial.src}
        imageAlt={heroImages.commercial.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Scope"
          title="What We Clean"
          intro="Cleaning is arranged around your premises and the areas your business relies on most."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeClean.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Planning"
          title="Cleaning Schedules"
          intro="The cleaning schedule should be based on property usage, operating hours and the level of cleaning required."
        />
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {schedules.map((option) => (
            <li key={option} className="text-sm leading-relaxed text-foreground">
              • {tx(option)}
            </li>
          ))}
        </ul>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Industrial Cleaning",
            text: "Heavy-duty cleaning for factories, warehouses and production facilities.",
            to: "/cleaning/industrial",
          },
          {
            title: "Staffing",
            text: "Trained cleaning staff supplied for ongoing site needs.",
            to: "/staffing",
          },
          {
            title: "Products",
            text: "Cleaning products for maintaining premises between visits.",
            to: "/products",
          },
        ]}
      />

      <CTABand
        title="Request Quote"
        text="Tell us about your premises and the schedule you need."
      />
    </>
  );
}
