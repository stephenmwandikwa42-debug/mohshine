import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CTABand, CheckList, LinkCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { articles, getArticle } from "@/lib/articles";
import { useText } from "@/lib/content";
import { absoluteUrl, businessId, seo } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article not found | MOH SHINE" }, { name: "robots", content: "noindex" }],
      };
    }
    const { slug, title, summary, date, image } = loaderData;
    const path = `/blog/${slug}`;
    return seo({
      path,
      title: title.length > 48 ? title : `${title} | MOH SHINE`,
      description: summary,
      type: "article",
      crumbs: [
        { name: "Blog", path: "/blog" },
        { name: title, path },
      ],
      data: [
        {
          "@type": "Article",
          headline: title,
          description: summary,
          image: absoluteUrl(image.src),
          datePublished: date,
          dateModified: date,
          mainEntityOfPage: absoluteUrl(path),
          author: { "@id": businessId },
          publisher: { "@id": businessId },
        },
      ],
    });
  },
  component: Page,
});

function Page() {
  const tx = useText();
  const article = Route.useLoaderData();
  const more = [
    ...articles.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...articles.filter((a) => a.category !== article.category),
  ].slice(0, 3);
  return (
    <>
      <PageHero
        image={article.image.src}
        imageAlt={article.image.alt}
        eyebrow={article.category}
        title={article.title}
        intro={article.summary}
      />

      <Section>
        <article className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          <p className="text-lg leading-relaxed text-foreground">{tx(article.intro)}</p>
          {article.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-2xl font-bold text-foreground">
                {tx(section.heading)}
              </h2>
              {section.text?.map((paragraph) => (
                <p key={paragraph} className="mt-3">
                  {tx(paragraph)}
                </p>
              ))}
              {section.list ? <CheckList className="mt-4" items={section.list} /> : null}
            </section>
          ))}
          <Link
            to={article.service.to}
            className="mt-10 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {tx(article.service.label)}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </article>
      </Section>

      <Section tone="muted">
        <SectionHead eyebrow="Guides" title="More to Read" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((item) => (
            <LinkCard
              key={item.slug}
              title={item.title}
              text={item.summary}
              to={`/blog/${item.slug}`}
              cta="Read the guide"
              image={item.image.src}
              imageAlt={item.image.alt}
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
