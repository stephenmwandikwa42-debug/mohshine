import { createFileRoute } from "@tanstack/react-router";
import { Camera } from "lucide-react";

import { CTABand, InfoCard, PageHero, Section, SectionHead } from "@/components/site/ui";
import { heroImages } from "@/lib/images";
import { useExtras, useText } from "@/lib/content";
import { BeforeAfter, Reviews } from "@/components/site/Proof";
import type { SiteContent } from "@/lib/site-content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/our-work")({
  head: ({ matches }) =>
    seo({
      path: "/our-work",
      title: "Our Work | MOH SHINE",
      description:
        "How MOH SHINE records completed cleaning, fumigation and moving jobs, with before and after photographs.",
      // Stays out of Google until there are real jobs to show.
      noindex: !(matches[0]?.loaderData as SiteContent | undefined)?.extras.jobs.length,
    }),
  component: Page,
});

const categories = [
  "All",
  "Domestic",
  "Commercial",
  "Industrial",
  "Post-Construction",
  "Fumigation",
  "Moving",
];

const recordFields = [
  "Before and after photographs",
  "Project category",
  "Property type",
  "Location",
  "Services provided",
  "The problem found on arrival",
  "A short description of the completed work",
];

function Page() {
  const tx = useText();
  const { jobs } = useExtras();
  return (
    <>
      <PageHero
        image={heroImages.ourWork.src}
        imageAlt={heroImages.ourWork.alt}
        eyebrow="Our Work"
        title="Our Work"
        intro="See selected cleaning, fumigation and facility-support assignments completed by MOH SHINE."
      />

      <Section>
        <SectionHead
          eyebrow="Portfolio"
          title="Real Jobs, Real Photographs"
          intro="This page shows completed assignments only. No stock images and no borrowed work — each entry is a job our own team carried out."
        />

        {jobs.length ? null : (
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
        )}

        {jobs.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {jobs.map((job) => (
              <BeforeAfter key={job.after} job={job} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card p-8 text-center shadow-card">
            <Camera className="mx-auto size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">
              {tx("Project Photographs Being Prepared")}
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {tx(
                "We are collecting before and after photographs from recent assignments, with client permission, before publishing them here. If you would like to see examples of work similar to your own requirement, ask us and we will share what is available.",
              )}
            </p>
          </div>
        )}
      </Section>

      {jobs.length ? null : (
        <Section tone="muted">
          <SectionHead
            eyebrow="What Each Entry Will Show"
            title="How Projects Are Documented"
            intro="Every published assignment follows the same structure so you can judge the work for yourself."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <InfoCard title="Details Recorded">
              <ul className="space-y-2">
                {recordFields.map((field) => (
                  <li key={field}>• {tx(field)}</li>
                ))}
              </ul>
            </InfoCard>
            <InfoCard title="Example Structure">
              <dl className="space-y-3">
                <div>
                  <dt className="font-semibold text-foreground">{tx("Project")}</dt>
                  <dd>{tx("Post-Construction Cleaning")}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">{tx("Property")}</dt>
                  <dd>{tx("Residential house")}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">{tx("Challenge")}</dt>
                  <dd>
                    {tx(
                      "Fine construction dust and surface residue remained after building work was completed.",
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">{tx("Work")}</dt>
                  <dd>
                    {tx(
                      "The team cleaned floors, windows, fittings, cabinetry and finished surfaces before occupation.",
                    )}
                  </dd>
                </div>
              </dl>
            </InfoCard>
          </div>
        </Section>
      )}

      <Reviews />

      <CTABand
        title="Request Similar Service"
        text="Describe the work you need and we will tell you how we would approach it."
      />
    </>
  );
}
