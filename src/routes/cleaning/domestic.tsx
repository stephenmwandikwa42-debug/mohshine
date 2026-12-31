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

export const Route = createFileRoute("/cleaning/domestic")({
  head: () => ({
    meta: [
      { title: "Domestic Cleaning | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Domestic cleaning for houses, apartments and rental properties, including routine, deep, move-in and move-out cleaning from MOH SHINE.",
      },
      {
        property: "og:title",
        content: "Domestic Cleaning | Moh-Shine Cleaners Movers & Fumigation",
      },
      {
        property: "og:description",
        content:
          "Domestic cleaning for houses, apartments and rental properties, including routine, deep, move-in and move-out cleaning from MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const cleaningOptions = [
  {
    title: "Routine Cleaning",
    text: "General cleaning for homes that require regular upkeep.",
  },
  {
    title: "Deep Cleaning",
    text: "More detailed cleaning targeting accumulated dirt, grease, dust and areas not normally covered during routine cleaning.",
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

const whatWeClean = [
  {
    title: "Kitchen",
    text: "Worktops, sinks, cabinet surfaces, exterior appliance surfaces, floors and accessible areas.",
  },
  {
    title: "Bathrooms",
    text: "Toilets, showers, sinks, mirrors, tiles and floors.",
  },
  {
    title: "Bedrooms",
    text: "Dusting, accessible surfaces and floor cleaning.",
  },
  {
    title: "Living Areas",
    text: "Floors, surfaces and general dust removal.",
  },
  {
    title: "Windows",
    text: "Accessible window and glass cleaning according to the agreed scope.",
  },
  {
    title: "Balconies",
    text: "Sweeping and washing depending on the surface and condition.",
  },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="Cleaning Services"
        title="Domestic Cleaning"
        intro="Cleaning for houses, apartments and rental properties, whether you need routine cleaning, deep cleaning or property preparation before moving."
        image={heroImages.domestic.src}
        imageAlt={heroImages.domestic.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Options"
          title="Cleaning Options"
          intro="Choose the type of cleaning that matches your home and its current condition."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {cleaningOptions.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Scope"
          title="What We Clean"
          intro="Our teams cover the areas of the home that matter most, agreed with you in advance."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeClean.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Fumigation",
            text: "Treat pest problems before or after deep cleaning.",
            to: "/fumigation",
          },
          {
            title: "Movers",
            text: "Combine moving with move-in or move-out cleaning.",
            to: "/movers",
          },
          {
            title: "Products",
            text: "Maintain the property after professional cleaning.",
            to: "/products",
          },
        ]}
      />

      <CTABand
        title="Book Cleaning"
        text="Tell us about your home and the type of cleaning you need."
      />
    </>
  );
}
