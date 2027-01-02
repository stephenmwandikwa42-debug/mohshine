import { createFileRoute, Link } from "@tanstack/react-router";

import { heroImages, servicePicture } from "@/lib/images";
import {
  CTABand,
  InfoCard,
  PageHero,
  RelatedServices,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { useText } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/movers")({
  head: () =>
    seo({
      path: "/movers",
      title: "Movers in Nairobi | House & Office Moving | MOH SHINE",
      description:
        "House, apartment and office movers in Nairobi. Packing, loading, transport and unloading, with cleaning or fumigation of the new place if you need it.",
      crumbs: [{ name: "Movers", path: "/movers" }],
    }),
  component: Page,
});

const domesticMoves = [
  {
    title: "House Moving",
    id: "house-moving",
    text: "Organized transport of household items between houses.",
  },
  {
    title: "Apartment Moving",
    id: "apartment-moving",
    text: "Moving support between apartments, including coordinated loading and unloading.",
  },
  {
    title: "Packing & Unpacking",
    id: "packing-unpacking",
    text: "Packing and unpacking assistance where requested.",
  },
  {
    title: "Furniture Moving",
    id: "furniture-moving",
    text: "Careful movement of household furniture between agreed locations.",
  },
];

const industrialMoves = [
  {
    title: "Office Relocation",
    id: "office-relocation",
    text: "Relocation of office furniture, equipment and business belongings.",
  },
  {
    title: "Warehouse Relocation",
    id: "warehouse-relocation",
    text: "Coordinated movement of suitable warehouse items between facilities.",
  },
  {
    title: "Machinery Moving",
    id: "machinery-moving",
    text: "Planned movement of suitable machinery after assessing access and handling needs.",
  },
  {
    title: "Business Relocation",
    id: "business-relocation",
    text: "Structured relocation support for commercial premises and operations.",
  },
];

const movingOptions = [
  {
    title: "Move Only",
    text: "Loading + Transport + Unloading",
  },
  {
    title: "Move + Clean",
    text: "Move + Move-Out Cleaning",
  },
  {
    title: "Move + Move-In Clean",
    text: "Move + Cleaning of New Property",
  },
  {
    title: "Complete Move",
    text: "Moving + Move-Out Cleaning + Move-In Cleaning",
  },
  {
    title: "Fresh Start",
    text: "Moving + Move-In Cleaning + Fumigation",
  },
];

const quoteQuestions = [
  "Pickup location",
  "Destination",
  "Property size",
  "Number of rooms",
  "Pickup floor",
  "Destination floor",
  "Lift availability",
  "Heavy items",
  "Preferred date",
  "Packing required?",
  "Move-Out Cleaning?",
  "Move-In Cleaning?",
  "Fumigation?",
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="Movers"
        title="Movers in Nairobi"
        intro="Residential and commercial moving services for clients relocating between homes, apartments, offices and business premises."
        image={heroImages.movers.src}
        imageAlt={heroImages.movers.alt}
      />

      <Section>
        <SectionHead
          eyebrow="Services"
          title="Domestic and Industrial Movers"
          intro="Moving support tailored to homes, apartments, offices, warehouses and business premises."
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div id="domestic-movers">
            <h2 className="font-display text-2xl font-bold text-primary-dark">
              {tx("Domestic Movers")}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {domesticMoves.map((item) => (
                <div key={item.title} id={item.id}>
                  <InfoCard title={item.title} image={servicePicture(item.id)}>
                    {tx(item.text)}
                  </InfoCard>
                </div>
              ))}
            </div>
          </div>
          <div id="industrial-movers">
            <h2 className="font-display text-2xl font-bold text-primary-dark">
              {tx("Industrial Movers")}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {industrialMoves.map((item) => (
                <div key={item.title} id={item.id}>
                  <InfoCard title={item.title} image={servicePicture(item.id)}>
                    {tx(item.text)}
                  </InfoCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Packages"
          title="Moving Options"
          intro="Moving can be combined with cleaning or fumigation depending on requirements."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {movingOptions.map((option) => (
            <InfoCard key={option.title} title={option.title}>
              {tx(option.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Quote Information"
          title="For an Accurate Quote"
          intro="Sharing the following details helps us prepare an accurate moving quote."
        />
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {quoteQuestions.map((question) => (
            <li key={question} className="text-sm leading-relaxed text-foreground">
              • {tx(question)}
            </li>
          ))}
        </ul>
        <Link to="/moving-checklist" className="tap mt-6 text-sm font-bold text-primary">
          {tx("Open the free moving checklist")}
        </Link>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Domestic Cleaning",
            text: "Move-in and move-out cleaning for houses and apartments.",
            to: "/cleaning/domestic",
          },
          {
            title: "Fumigation",
            text: "Pest treatment for homes and businesses before or after a move.",
            to: "/fumigation",
          },
          {
            title: "Post-Construction",
            text: "Detailed cleaning to prepare a property for occupation or handover.",
            to: "/cleaning/post-construction",
          },
        ]}
      />

      <CTABand
        title="Get Moving Quote"
        text="Share your pickup location, destination and requirements so we can prepare an accurate quote."
      />
    </>
  );
}
