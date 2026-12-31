import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { CheckList, CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { ServiceRequestDialog } from "@/components/site/ServiceRequestDialog";
import { getServiceBySlug, serviceCatalogue } from "@/lib/service-catalogue";
import { serviceExtras } from "@/lib/service-extras";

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
    const title = `${loaderData.title} | MOH SHINE`;
    const url = `${import.meta.env["VITE_SITE_URL"] ?? ""}/services/${loaderData.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.intro },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: loaderData.title,
            description: loaderData.intro,
            provider: {
              "@type": "LocalBusiness",
              name: "Moh-Shine Cleaners Movers & Fumigation",
              telephone: "+254712691163",
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  component: ServicePage,
});

function ServicePage() {
  const service = Route.useLoaderData();
  const extras = serviceExtras[service.category];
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
            triggerClassName="inline-flex h-12 items-center rounded-md bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/90"
          />
          <p className="text-sm text-muted-foreground">
            Free, no-obligation request — we confirm scope and pricing with you directly.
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
            <h2 className="mt-10 font-display text-2xl font-semibold text-foreground">
              What the service can include
            </h2>
            <CheckList items={service.includes} columns={2} className="mt-5" />
          </div>
          <div className="rounded-lg border border-border bg-secondary p-7">
            <p className="eyebrow">For an accurate quote</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
              Details to Share
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The final scope depends on the property, access and condition. These details help us
              respond accurately.
            </p>
            <CheckList items={service.quoteDetails} className="mt-6" />
            <ServiceRequestDialog
              serviceSlug={service.slug}
              serviceTitle={service.title}
              triggerClassName="mt-7 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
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
              <span className="font-display text-3xl font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm font-semibold text-foreground">
          Ideal for:{" "}
          <span className="font-normal text-muted-foreground">{extras.audience.join(" • ")}</span>
        </p>
      </Section>

      <Section>
        <SectionHead eyebrow="Questions" title="Frequently Asked" />
        <div className="mt-8 divide-y divide-border rounded-lg border border-border">
          {extras.faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-display font-semibold text-foreground">
                {f.q}
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{f.a}</p>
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
                className="rounded-lg border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-lift"
              >
                <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.intro}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-primary">
                  View service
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
  return (
    <Section>
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="eyebrow">Service unavailable</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground">
          Service Not Found
        </h1>
        <p className="mt-4 text-muted-foreground">
          This service page does not exist or may have moved.
        </p>
        <Link
          to="/cleaning"
          className="mt-7 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          View All Services
        </Link>
      </div>
    </Section>
  );
}
