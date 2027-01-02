import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { finder, packages } from "@/lib/service-extras";
import { getServiceBySlug } from "@/lib/service-catalogue";
import { cardImages, servicePicture } from "@/lib/images";
import { CardPhoto, Section, SectionHead } from "@/components/site/ui";
import { useText } from "@/lib/content";

export function ServiceFinder() {
  const tx = useText();
  const [active, setActive] = useState(0);
  return (
    <Section>
      <SectionHead eyebrow="Find Your Service" title="What do you need help with?" />
      <div className="mt-8 flex flex-wrap gap-2" role="tablist">
        {finder.map((group, i) => (
          <button
            key={group.label}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full border px-5 py-2 text-sm font-bold transition-colors ${
              active === i
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary"
            }`}
          >
            {tx(group.label)}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(finder[active]?.options ?? []).map((slug) => {
          const s = getServiceBySlug(slug);
          if (!s) return null;
          return (
            <Link
              key={slug}
              to="/services/$slug"
              params={{ slug }}
              className="group flex overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift sm:block"
            >
              <CardPhoto
                {...servicePicture(slug)}
                className="h-auto w-28 shrink-0 sm:h-36 sm:w-full"
              />
              <span className="block min-w-0 flex-1 p-4 sm:p-5">
                <h3 className="font-display text-base font-bold text-foreground">{tx(s.title)}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{tx(s.intro)}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                  {tx("Get this service")}{" "}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

export function PackagesSection() {
  const tx = useText();
  return (
    <Section>
      <SectionHead
        eyebrow="Combined Packages"
        title="One Team. One Booking."
        intro="Cleaning, fumigation and moving combined — so you deal with one company instead of three."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((p) => (
          <div
            key={p.name}
            className="flex flex-col overflow-hidden rounded-lg border border-border border-t-4 border-t-primary bg-card shadow-card transition-shadow hover:shadow-lift"
          >
            {cardImages[p.name] ? <CardPhoto {...cardImages[p.name]!} /> : null}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold text-foreground">{tx(p.name)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{tx(p.forWho)}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-foreground">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {tx(i)}
                  </li>
                ))}
              </ul>
              <Link
                to="/quote"
                className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                {tx("Request Package")}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
