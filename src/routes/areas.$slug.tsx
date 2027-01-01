import { createFileRoute, notFound } from "@tanstack/react-router";

import { BeforeAfter, Reviews } from "@/components/site/Proof";
import { CTABand, LinkCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { useExtras } from "@/lib/content";
import { getSiteContent } from "@/lib/content.functions";
import { heroImages, serviceImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { services } from "@/lib/site";
import { areaSlug } from "@/lib/site-content";

export const Route = createFileRoute("/areas/$slug")({
  loader: async ({ params }) => {
    const { extras } = await getSiteContent();
    const area = extras.areas.find((item) => areaSlug(item.name) === params.slug);
    if (!area) throw notFound();
    return area;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Area not found | MOH SHINE" }, { name: "robots", content: "noindex" }],
      };
    }
    const path = `/areas/${params.slug}`;
    return seo({
      path,
      title: `Cleaning, Fumigation & Movers in ${loaderData.name} | MOH SHINE`,
      description: loaderData.text.slice(0, 155),
      crumbs: [
        { name: "Areas We Serve", path: "/areas" },
        { name: loaderData.name, path },
      ],
    });
  },
  component: Page,
});

function Page() {
  const area = Route.useLoaderData();
  const jobs = useExtras().jobs.filter((job) => job.area === area.name);
  return (
    <>
      <PageHero
        image={heroImages.home.src}
        imageAlt={heroImages.home.alt}
        eyebrow="Areas We Serve"
        title={`Cleaning, Fumigation and Movers in ${area.name}`}
        intro={area.text}
      />
      <Section tone="muted">
        <SectionHead eyebrow={area.name} title="Our Services Here" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <LinkCard
              key={service.to}
              {...service}
              image={serviceImages[service.to]?.src}
              imageAlt={serviceImages[service.to]?.alt}
            />
          ))}
        </div>
      </Section>
      {jobs.length ? (
        <Section>
          <SectionHead eyebrow="Our Work" title="Jobs We Have Done Nearby" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {jobs.map((job) => (
              <BeforeAfter key={job.after} job={job} />
            ))}
          </div>
        </Section>
      ) : null}
      <Reviews area={area.name} />
      <CTABand />
    </>
  );
}
