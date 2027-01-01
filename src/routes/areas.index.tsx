import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { useExtras, useText } from "@/lib/content";
import { heroImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { areaSlug } from "@/lib/site-content";

export const Route = createFileRoute("/areas/")({
  head: () =>
    seo({
      path: "/areas",
      title: "Areas We Serve in and Around Nairobi | MOH SHINE",
      description:
        "See where MOH SHINE offers cleaning, fumigation and moving, and ask about your estate or town on WhatsApp.",
      crumbs: [{ name: "Areas We Serve", path: "/areas" }],
    }),
  component: Page,
});

function Page() {
  const tx = useText();
  const { areas } = useExtras();
  return (
    <>
      <PageHero
        image={heroImages.home.src}
        imageAlt={heroImages.home.alt}
        eyebrow="Areas We Serve"
        title="Cleaning, Fumigation and Moving Near You"
        intro="We work in Nairobi. Tell us your estate or town and we will confirm whether we can come and when."
      />
      {areas.length ? (
        <Section>
          <SectionHead eyebrow="Where We Work" title="Choose Your Area" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <li key={area.name}>
                <Link
                  to="/areas/$slug"
                  params={{ slug: areaSlug(area.name) }}
                  className="flex min-h-14 items-center gap-3 rounded-lg border border-border bg-card p-5 font-display font-bold shadow-card hover:border-primary"
                >
                  <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex-1">{area.name}</span>
                  <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <CTABand
        title="Is Your Area Covered?"
        text={tx("Send us your location and the service you need, and we will tell you.")}
        showSiteVisit={false}
      />
    </>
  );
}
