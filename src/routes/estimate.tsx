import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { PageHero, Section } from "@/components/site/ui";
import { formatKes } from "@/lib/cart";
import { useExtras, useSite, useText } from "@/lib/content";
import { heroImages } from "@/lib/images";
import { countedServices, estimate, homeSizes, sizedServices } from "@/lib/price-list";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/estimate")({
  head: () =>
    seo({
      path: "/estimate",
      title: "House Cleaning & Moving Price Estimate | MOH SHINE",
      description:
        "Choose your home size and the cleaning, fumigation or moving you need in Nairobi, then send the list to MOH SHINE on WhatsApp for a confirmed price.",
      crumbs: [{ name: "Price Estimate", path: "/estimate" }],
    }),
  component: Page,
});

const pill = (active: boolean) =>
  cn(
    "min-h-12 rounded-md border px-4 py-2.5 text-left text-base font-semibold transition-colors lg:text-sm",
    active
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border bg-card text-foreground hover:border-primary",
  );

function Page() {
  const tx = useText();
  const { whatsappLink } = useSite();
  const { prices } = useExtras();
  const [size, setSize] = useState<string>("s2");
  const [services, setServices] = useState<string[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  const result = estimate({ size, services, counts }, prices);
  const home = homeSizes.find((item) => item.id === size)!.label;
  const list = result.lines
    .map((line) => `- ${line.label}${line.count ? ` (${line.unit}: ${line.count})` : ""}`)
    .join("\n");
  const details = `Home: ${home}\n${list}${
    result.total > 0
      ? `\nEstimate on the website: from ${formatKes(result.total)}${result.complete ? "" : ", other items to be priced"}`
      : ""
  }`;
  const first = sizedServices.find((service) => services.includes(service.id));

  const change = (id: string, by: number) =>
    setCounts((current) => ({
      ...current,
      [id]: Math.min(50, Math.max(0, (current[id] ?? 0) + by)),
    }));

  return (
    <>
      <PageHero
        form
        image={heroImages.domestic.src}
        imageAlt={heroImages.domestic.alt}
        eyebrow="Price Estimate"
        title="What Will It Cost?"
        intro="Pick what you need below and send us the list. We confirm the final price before any work starts."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="space-y-10">
            <fieldset>
              <legend className="font-display text-xl font-bold">
                {tx("How big is your home?")}
              </legend>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {homeSizes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={size === item.id}
                    onClick={() => setSize(item.id)}
                    className={pill(size === item.id)}
                  >
                    {tx(item.label)}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xl font-bold">{tx("What do you need?")}</legend>
              <p className="mt-1 text-sm text-muted-foreground">
                {tx("Choose as many as you like.")}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sizedServices.map((item) => {
                  const active = services.includes(item.id);
                  const price = prices[`${item.id}-${size}`];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setServices(
                          active ? services.filter((id) => id !== item.id) : [...services, item.id],
                        )
                      }
                      className={pill(active)}
                    >
                      {tx(item.label)}
                      {price ? (
                        <span
                          className={cn(
                            "mt-0.5 block text-sm font-medium",
                            active ? "text-white/85" : "text-muted-foreground",
                          )}
                        >
                          {tx("from")} {formatKes(price)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xl font-bold">{tx("Anything extra?")}</legend>
              <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-card">
                {countedServices.map((item) => {
                  const count = counts[item.id] ?? 0;
                  const price = prices[item.id];
                  return (
                    <li key={item.id} className="flex items-center justify-between gap-4 p-4">
                      <span>
                        <span className="block font-semibold">{tx(item.label)}</span>
                        <span className="text-sm text-muted-foreground">
                          {price ? `${formatKes(price)} × ` : ""}
                          {tx(item.unit)}
                        </span>
                      </span>
                      <span className="flex items-center rounded-md border border-input">
                        <button
                          type="button"
                          aria-label={`${tx("Less")}: ${tx(item.label)}`}
                          disabled={count === 0}
                          onClick={() => change(item.id, -1)}
                          className="flex size-11 items-center justify-center disabled:opacity-35"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-bold" aria-live="polite">
                          {count}
                        </span>
                        <button
                          type="button"
                          aria-label={`${tx("More")}: ${tx(item.label)}`}
                          onClick={() => change(item.id, 1)}
                          className="flex size-11 items-center justify-center"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          </div>

          <aside className="rounded-lg border border-border border-t-4 border-t-primary bg-card p-6 shadow-card lg:sticky lg:top-36">
            <h2 className="font-display text-xl font-bold">{tx("Your list")}</h2>
            {result.lines.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tx("Choose at least one service to see your list here.")}
              </p>
            ) : (
              <>
                <p className="mt-1 text-sm text-muted-foreground">{tx(home)}</p>
                <ul className="mt-4 divide-y divide-border text-sm" aria-live="polite">
                  {result.lines.map((line) => (
                    <li key={line.label} className="flex justify-between gap-4 py-2.5">
                      <span>
                        {tx(line.label)}
                        {line.unit ? ` (${tx(line.unit)}: ${line.count})` : ""}
                      </span>
                      <span className="shrink-0 font-semibold">
                        {line.price === undefined ? tx("We will confirm") : formatKes(line.price)}
                      </span>
                    </li>
                  ))}
                </ul>
                {result.total > 0 ? (
                  <p className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                    <span className="font-semibold">{tx("Estimate from")}</span>
                    <span className="font-display text-2xl font-extrabold text-primary">
                      {formatKes(result.total)}
                    </span>
                  </p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tx(
                    "The final price depends on the condition of the place, the distance and access. We agree it with you first.",
                  )}
                </p>
                <a
                  href={whatsappLink(`Hello MOH SHINE, please confirm a price for:\n${details}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {tx("Send on WhatsApp")}
                </a>
                <Link
                  to="/quote"
                  hash="quote-form"
                  search={{ service: first?.quote ?? "domestic", property: "Home", details }}
                  className="mt-3 flex h-12 items-center justify-center rounded-md border border-primary px-5 text-sm font-bold text-primary hover:bg-accent"
                >
                  {tx("Send with a form instead")}
                </Link>
              </>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
