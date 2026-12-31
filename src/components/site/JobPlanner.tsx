import { Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";
import { useState } from "react";

import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const needs = [
  { id: "cleaning", label: "Cleaning" },
  { id: "fumigation", label: "Fumigation" },
  { id: "movers", label: "Moving" },
  { id: "staffing", label: "Regular cleaning staff" },
  { id: "products", label: "Cleaning products" },
] as const;

const places = ["Home", "Office or shop", "Factory or warehouse", "New building"] as const;

type Need = (typeof needs)[number]["id"];
type Place = (typeof places)[number];

/** Puts the chosen services in the order the work would be done. */
function planSteps(chosen: Need[], place: Place) {
  const has = (need: Need) => chosen.includes(need);
  const moving = has("movers");
  const steps = ["We confirm the scope and price with you before any work starts"];
  if (has("cleaning")) {
    steps.push(
      place === "New building"
        ? "Clear building dust and residue, then clean every finished surface"
        : moving
          ? "Clean the new place while it is still empty"
          : "Clean the agreed rooms and areas",
    );
  }
  if (has("fumigation")) {
    steps.push(
      moving
        ? "Fumigate the new place before furniture arrives"
        : "Inspect and treat for pests, with clear re-entry times",
    );
  }
  if (moving) steps.push("Load, transport and unload your belongings");
  if (moving && has("cleaning")) steps.push("Clean the old place, ready for handover");
  if (has("staffing")) steps.push("Assign cleaning staff for ongoing care");
  if (has("products")) steps.push("Deliver cleaning products to your door");
  steps.push("Walk through the finished work with you");
  return steps;
}

function quoteService(chosen: Need[], place: Place) {
  if (chosen.length > 1) return "combined";
  const [only] = chosen;
  if (only !== "cleaning") return only ?? "";
  if (place === "Home") return "domestic";
  if (place === "Office or shop") return "commercial";
  if (place === "Factory or warehouse") return "industrial";
  return "post-construction";
}

const optionClass = (on: boolean) =>
  cn(
    "inline-flex min-h-12 items-center gap-2 rounded-md border px-4 text-base font-medium transition-colors",
    on
      ? "border-primary-dark bg-primary-dark text-white"
      : "border-input bg-background text-foreground hover:border-primary-dark",
  );

export function JobPlanner() {
  const [chosen, setChosen] = useState<Need[]>(["cleaning", "fumigation", "movers"]);
  const [place, setPlace] = useState<Place>("Home");
  const steps = planSteps(chosen, place);
  const labels = needs.filter((n) => chosen.includes(n.id)).map((n) => n.label);
  const summary = `Services needed: ${labels.join(", ")}. Property: ${place}.`;

  const toggle = (need: Need) =>
    setChosen((current) =>
      current.includes(need) ? current.filter((n) => n !== need) : [...current, need],
    );

  return (
    <section id="plan" className="scroll-mt-24 bg-secondary py-16 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-semibold leading-[1.08] sm:text-4xl lg:text-5xl">
            Pick what you need. See how the job runs.
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            Cleaning, pest control and moving depend on each other. We put them in the right order,
            so you make one request instead of coordinating three companies.
          </p>

          <fieldset className="mt-10">
            <legend className="text-lg font-semibold">What needs doing?</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {needs.map((need) => {
                const on = chosen.includes(need.id);
                return (
                  <button
                    key={need.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(need.id)}
                    className={optionClass(on)}
                  >
                    {on ? <Check className="size-4" aria-hidden="true" /> : null}
                    {need.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-lg font-semibold">Where?</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {places.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={place === option}
                  onClick={() => setPlace(option)}
                  className={optionClass(place === option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col bg-background p-6 sm:p-10">
          <h3 className="text-2xl font-semibold">Your plan</h3>
          {chosen.length ? (
            <>
              <ol className="mt-6 flex-1" aria-live="polite">
                {steps.map((step, index) => (
                  <li key={step} className="relative flex gap-5 pb-6 last:pb-0">
                    {index < steps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-8 h-[calc(100%-2rem)] w-px bg-border"
                      />
                    ) : null}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-semibold text-primary-dark">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 text-lg leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/quote"
                  search={{
                    service: quoteService(chosen, place),
                    property: place,
                    details: summary,
                  }}
                  hash="quote-form"
                  className="btn bg-brand-red text-white hover:bg-[#b32226]"
                >
                  Get a quote for this plan
                </Link>
                <a
                  href={whatsappLink(`Hello MOH SHINE, I would like a quotation. ${summary}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-primary-dark text-primary-dark hover:bg-secondary"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Send it on WhatsApp
                </a>
              </div>
            </>
          ) : (
            <p className="mt-6 text-lg text-muted-foreground">
              Choose at least one service to see your plan.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
