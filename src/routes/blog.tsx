import { createFileRoute } from "@tanstack/react-router";

import { CTABand, InfoCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { heroImages } from "@/lib/images";
import { useText } from "@/lib/content";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Practical guides on cleaning, fumigation, cleaning products, moving and facility management from the MOH SHINE team.",
      },
      { property: "og:title", content: "Blog | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Practical guides on cleaning, fumigation, cleaning products, moving and facility management.",
      },
    ],
  }),
  component: Page,
});

const categories = ["Cleaning", "Fumigation", "Products", "Moving", "Facilities"];

const planned = [
  {
    title: "What Does Post-Construction Cleaning Include?",
    category: "Cleaning",
  },
  { title: "How to Prepare Your Home for Fumigation", category: "Fumigation" },
  { title: "What Information Is Needed for a Moving Quote?", category: "Moving" },
  {
    title: "Move-In Cleaning: What Should Be Done Before Moving In?",
    category: "Cleaning",
  },
  { title: "When Does an Office Need Deep Cleaning?", category: "Facilities" },
  { title: "Signs You May Have a Cockroach Problem", category: "Fumigation" },
  { title: "Why Warehouses Need Scheduled Pest Control", category: "Facilities" },
  { title: "How Industrial Cleaning Differs From Office Cleaning", category: "Cleaning" },
];

function Page() {
  const tx = useText();
  return (
    <>
      <PageHero
        image={heroImages.blog.src}
        imageAlt={heroImages.blog.alt}
        eyebrow="Blog"
        title="Blog"
        intro="Straightforward answers to the questions clients ask us most about cleaning, fumigation, products, moving and facility management."
      />

      <Section>
        <SectionHead
          eyebrow="Coming Soon"
          title="Articles In Preparation"
          intro="The articles below are being written by our team. Until they are published, call or WhatsApp us with any question and we will answer directly."
        />

        <ul className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li
              key={category}
              className="rounded-md bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground"
            >
              {tx(category)}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planned.map((article) => (
            <InfoCard key={article.title} title={article.title}>
              <p className="eyebrow text-primary">{tx(article.category)}</p>
              <p className="mt-2">{tx("Article in preparation.")}</p>
            </InfoCard>
          ))}
        </div>
      </Section>

      <CTABand
        title="Have a Question Now?"
        text="You do not have to wait for an article. Send us your question and we will answer it directly."
        showSiteVisit={false}
      />
    </>
  );
}
