import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { ChevronDown } from "lucide-react";

import { servicePicture } from "@/lib/images";
import {
  CardPhoto,
  CheckList,
  CTABand,
  PageHero,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { ServiceRequestDialog } from "@/components/site/ServiceRequestDialog";
import { getServiceBySlug, serviceCatalogue } from "@/lib/service-catalogue";
import { absoluteUrl, businessId, seo } from "@/lib/seo";
import { serviceExtras } from "@/lib/service-extras";
import { useText } from "@/lib/content";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Service Not Found | MOH SHINE" }, { name: "robots", content: "noindex" }],
      };
    }
    const { slug, title, intro } = loaderData;
    const path = `/services/${slug}`;
    const parent = {
      Cleaning: { name: "Cleaning", path: "/cleaning" },
      Fumigation: { name: "Fumigation", path: "/fumigation" },
      "Domestic Movers": { name: "Movers", path: "/movers" },
      "Industrial Movers": { name: "Movers", path: "/movers" },
    }[loaderData.category];
    return seo({
      path,
      title: `${title} in Nairobi | MOH SHINE`,
      description: `${intro} Call or WhatsApp MOH SHINE in Nairobi for a quote.`,
      crumbs: [parent, { name: title, path }],
      data: [
        {
          "@type": "Service",
          name: title,
          serviceType: title,
          description: intro,
          url: absoluteUrl(path),
          areaServed: { "@type": "City", name: "Nairobi" },
          provider: { "@id": businessId },
        },
      ],
    });
  },
  notFoundComponent: ServiceNotFound,
  component: ServicePage,
});

function ServicePage() {
  const tx = useText();
  const service = Route.useLoaderData();
  const extras = serviceExtras[service.category];
  const picture = servicePicture(service.slug);
  const related = serviceCatalogue
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        intro={service.intro}
        image={service.image.src}
        imageAlt={service.image.alt}
      />

      <div className="border-b border-border bg-background">
        <div className="container-page flex flex-wrap items-center gap-4 py-5">
          <ServiceRequestDialog
            serviceSlug={service.slug}
            serviceTitle={service.title}
            triggerClassName="inline-flex h-12 items-center rounded-md bg-primary px-7 text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-card transition-colors hover:bg-primary/90"
          />
          <p className="text-sm text-muted-foreground">
            {tx("Free, no-obligation request — we confirm scope and pricing with you directly.")}
          </p>
        </div>
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <SectionHead
              eyebrow="Service Overview"
              title={`About ${service.title}`}
              intro={service.overview}
            />
            {picture.src !== service.image.src ? (
              <CardPhoto
                {...picture}
                className="mt-8 h-56 rounded-lg border border-border sm:h-72"
              />
            ) : null}
            <h2 className="mt-10 font-display text-2xl font-bold text-foreground">
              {tx("What the service can include")}
            </h2>
            <CheckList items={service.includes} columns={2} className="mt-5" />
          </div>
          <div className="rounded-lg border border-border bg-secondary p-7">
            <p className="eyebrow">{tx("For an accurate quote")}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              {tx("Details to Share")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx(
                "The final scope depends on the property, access and condition. These details help us respond accurately.",
              )}
            </p>
            <CheckList items={service.quoteDetails} className="mt-6" />
            <ServiceRequestDialog
              serviceSlug={service.slug}
              serviceTitle={service.title}
              triggerClassName="mt-7 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
            />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="How It Works"
          title={`Your ${service.title} in 4 Steps`}
          intro={extras.timing}
        />
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {extras.steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-lg border border-border bg-card p-6 shadow-card"
            >
              <span className="font-display text-3xl font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                {tx(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(step.text)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm font-semibold text-foreground">
          {tx("Ideal for:")}{" "}
          <span className="font-normal text-muted-foreground">{extras.audience.join(" • ")}</span>
        </p>
      </Section>

      <Section>
        <SectionHead eyebrow="Questions" title="Frequently Asked" />
        <div className="mt-8 divide-y divide-border rounded-lg border border-border">
          {extras.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display font-bold text-foreground [&::-webkit-details-marker]:hidden">
                {tx(f.q)}
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed text-muted-foreground sm:text-sm">
                {tx(f.a)}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {related.length ? (
        <Section tone="muted">
          <SectionHead eyebrow="Related Services" title={`More ${service.category} Services`} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/services/$slug"
                params={{ slug: item.slug }}
                className="overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
              >
                <CardPhoto {...servicePicture(item.slug)} />
                <span className="block p-6">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {tx(item.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {tx(item.intro)}
                  </p>
                  <span className="mt-5 inline-block text-sm font-bold text-primary">
                    {tx("View service →")}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <CTABand
        title={`Request ${service.title}`}
        text="Tell us the location, scope and preferred date so we can confirm the next step."
      />
    </>
  );
}

function ServiceNotFound() {
  const tx = useText();
  return (
    <Section>
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="eyebrow">{tx("Service unavailable")}</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground">
          {tx("Service Not Found")}
        </h1>
        <p className="mt-4 text-muted-foreground">
          {tx("This service page does not exist or may have moved.")}
        </p>
        <Link
          to="/cleaning"
          className="mt-7 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground"
        >
          {tx("View All Services")}
        </Link>
      </div>
    </Section>
  );
}
