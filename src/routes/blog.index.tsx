import { createFileRoute } from "@tanstack/react-router";

import { CTABand, LinkCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { articles } from "@/lib/articles";
import { heroImages } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo({
      path: "/blog",
      title: "Cleaning, Fumigation & Moving Guides | MOH SHINE",
      description:
        "Simple guides on preparing for fumigation, spotting pests, moving house and cleaning homes, offices and warehouses, from MOH SHINE in Nairobi.",
      crumbs: [{ name: "Blog", path: "/blog" }],
    }),
  component: Page,
});

function Page() {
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
          eyebrow="Guides"
          title="Practical Advice Before You Book"
          intro="Short guides you can use today, whether or not you need our team."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <LinkCard
              key={article.slug}
              title={article.title}
              text={article.summary}
              to={`/blog/${article.slug}`}
              cta="Read the guide"
              image={article.image.src}
              imageAlt={article.image.alt}
            />
          ))}
        </div>
      </Section>

      <CTABand
        title="Have a Question Now?"
        text="Send us your question and we will answer it directly."
        showSiteVisit={false}
      />
    </>
  );
}
