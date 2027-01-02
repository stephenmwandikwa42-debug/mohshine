import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import {
  CardPhoto,
  CTABand,
  CheckList,
  InfoCard,
  PageHero,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { formatKes } from "@/lib/cart";
import { useExtras, useText } from "@/lib/content";
import { heroImages, cardImages } from "@/lib/images";
import { homeSizes } from "@/lib/price-list";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plans")({
  head: () =>
    seo({
      path: "/plans",
      title: "Weekly & Monthly Cleaning Plans in Nairobi | MOH SHINE",
      description:
        "Regular cleaning for homes and offices in Nairobi: every week, every two weeks or once a month, on a day that suits you. Ask MOH SHINE for a plan.",
      crumbs: [
        { name: "Cleaning", path: "/cleaning" },
        { name: "Cleaning Plans", path: "/plans" },
      ],
    }),
  component: Page,
});

const places = ["Home", "Office"] as const;

const plans = [
  {
    name: "Every Week",
    Home: "For busy families, homes with children or pets, and anyone who wants the house always ready.",
    Office: "For offices with daily visitors or a shared kitchen and washrooms.",
  },
  {
    name: "Every Two Weeks",
    Home: "For couples and small households that keep things tidy between visits.",
    Office: "For small teams that handle their own daily tidying.",
  },
  {
    name: "Once a Month",
    Home: "For a thorough clean of kitchens, bathrooms and the places that get missed.",
    Office: "For quiet offices, stores and meeting spaces.",
  },
];

const officePhotos = [
  heroImages.commercial,
  cardImages["Business Care Package"]!,
  heroImages.ourWork,
];

const included = {
  Home: [
    "Floors swept and mopped",
    "Kitchen surfaces, sink and cooker top",
    "Bathrooms and toilets",
    "Dusting of furniture and shelves",
    "Rubbish taken out",
  ],
  Office: [
    "Desks and shared surfaces",
    "Floors vacuumed or mopped",
    "Washrooms",
    "Kitchen area",
    "Bins emptied",
  ],
};

function Page() {
  const tx = useText();
  const { prices } = useExtras();
  const [place, setPlace] = useState<(typeof places)[number]>("Home");
  const known = homeSizes.flatMap((size) => prices[`regular-${size.id}`] ?? []);

  return (
    <>
      <PageHero
        image={heroImages.cleaning.src}
        imageAlt={heroImages.cleaning.alt}
        eyebrow="Cleaning Plans"
        title="Regular Cleaning, Arranged Once"
        intro="Choose how often we come. We agree the day, the tasks and the price with you before the first visit."
      />

      <Section>
        <SectionHead
          eyebrow="Choose a Plan"
          title="How Often Should We Come?"
          intro="Pick the one closest to what you need. We adjust it to your home or office."
        />
        <div className="mt-8 flex gap-2" role="group" aria-label={tx("Type of place")}>
          {places.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={place === item}
              onClick={() => setPlace(item)}
              className={cn(
                "min-h-11 rounded-full border px-6 text-sm font-bold transition-colors",
                place === item
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary",
              )}
            >
              {tx(item === "Home" ? "My home" : "My office")}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className="flex flex-col overflow-hidden rounded-lg border border-border border-t-4 border-t-primary bg-card shadow-card"
            >
              <CardPhoto {...(place === "Home" ? cardImages[plan.name]! : officePhotos[index]!)} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold">{tx(plan.name)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tx(plan[place])}
                </p>
                {place === "Home" && known.length ? (
                  <p className="mt-4 text-sm font-semibold">
                    {tx("Visits from")}{" "}
                    <span className="text-lg font-extrabold text-primary">
                      {formatKes(Math.min(...known))}
                    </span>
                  </p>
                ) : null}
                <Link
                  to="/quote"
                  hash="quote-form"
                  search={{
                    service: place === "Home" ? "domestic" : "commercial",
                    property: place,
                    details: `Cleaning plan: ${plan.name}\nPreferred day: `,
                  }}
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                >
                  {tx("Ask for this plan")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-5 lg:grid-cols-2">
          <InfoCard title="What a Visit Can Cover">
            <CheckList items={included[place]} />
          </InfoCard>
          <InfoCard title="Good to Add Now and Then">
            <CheckList
              items={[
                "Window cleaning",
                "Sofa, carpet and mattress cleaning",
                "Fumigation",
                "Deep cleaning before holidays or visitors",
              ]}
            />
          </InfoCard>
        </div>
      </Section>

      <CTABand
        title="Need Cleaners Every Day?"
        text="We also supply cleaning staff to offices, apartments, schools and factories."
      />
    </>
  );
}
