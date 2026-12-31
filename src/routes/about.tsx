import { createFileRoute } from "@tanstack/react-router";

import { heroImages } from "@/lib/images";
import { CTABand, InfoCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { useText } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Moh-Shine Cleaners Movers & Fumigation provides cleaning, pest control, cleaning products, cleaning personnel and moving services for residential, commercial and industrial clients.",
      },
      { property: "og:title", content: "About | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Moh-Shine Cleaners Movers & Fumigation provides cleaning, pest control, cleaning products, cleaning personnel and moving services for residential, commercial and industrial clients.",
      },
    ],
  }),
  component: Page,
});

const values = [
  {
    title: "Professionalism",
    text: "Treat every property, client and assignment with respect.",
  },
  {
    title: "Reliability",
    text: "Deliver agreed work according to the planned scope and schedule.",
  },
  {
    title: "Quality",
    text: "Every completed cleaning assignment should show a visible improvement.",
  },
  {
    title: "Safety",
    text: "Use cleaning methods, equipment and products suitable for the working environment.",
  },
  {
    title: "Integrity",
    text: "Communicate clearly about the scope of work and client expectations.",
  },
  {
    title: "Teamwork",
    text: "Coordinate cleaners, supervisors and clients to achieve consistent results.",
  },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About"
        intro="Moh-Shine Cleaners Movers & Fumigation provides cleaning, pest control, cleaning products, cleaning personnel and moving services for residential, commercial and industrial clients."
        image={heroImages.about.src}
        imageAlt={heroImages.about.alt}
      />

      <Section>
        <SectionHead eyebrow="Company" title="Who We Are" />
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            {tx(
              "MOH SHINE helps homeowners, businesses, institutions and property managers maintain cleaner and more manageable spaces.",
            )}
          </p>
          <p>
            {tx(
              "Our work ranges from individual home cleaning to commercial contracts, industrial cleaning, pest control, cleaning staff supply and relocation support.",
            )}
          </p>
          <p>
            {tx(
              "Because these requirements often overlap, MOH SHINE brings them together under one company.",
            )}
          </p>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-2">
          <InfoCard title="Mission">
            {tx(
              "To provide dependable cleaning, hygiene and facility-support services that help clients maintain clean, safe and well-managed environments.",
            )}
          </InfoCard>
          <InfoCard title="Vision">
            {tx(
              "To build a trusted service company known for reliable cleaning, pest control, staffing, cleaning products and facility-support solutions.",
            )}
          </InfoCard>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="What Guides Us" title="Values" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((item) => (
            <InfoCard key={item.title} title={item.title}>
              {tx(item.text)}
            </InfoCard>
          ))}
        </div>
      </Section>

      <CTABand
        title="Work With MOH SHINE"
        text="Tell us about your property and requirements and we will advise on the next step."
      />
    </>
  );
}
