import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";

import { CTABand, PageHero, RelatedServices, Section, SectionHead } from "@/components/site/ui";
import { heroImages } from "@/lib/images";
import { createBooking } from "@/lib/shop.functions";

import { useSite, useText } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/booking")({
  head: () =>
    seo({
      path: "/booking",
      title: "Book Cleaning, Fumigation or Movers in Nairobi | MOH SHINE",
      description:
        "Book a cleaner, fumigation visit or moving team online. Choose the service, date and time, and we call you to confirm before anyone is sent.",
      crumbs: [{ name: "Book a Service", path: "/booking" }],
    }),
  component: Page,
});

const servicesList = [
  "Domestic Cleaning",
  "Commercial Cleaning",
  "Industrial Cleaning",
  "Post-Construction Cleaning",
  "Specialist Cleaning",
  "Fumigation",
  "Cleaning Staff",
  "Movers",
  "Cleaning Products Delivery",
];

const timeSlots = ["Morning", "Midday", "Afternoon", "Evening", "Flexible"];

const propertyTypes = [
  "House",
  "Apartment",
  "Office",
  "Shop",
  "Factory",
  "Warehouse",
  "School",
  "Hotel or restaurant",
  "Construction site",
  "Other",
];

const labelClass = "text-sm font-semibold text-foreground";
const fieldClass =
  "mt-2 h-12 w-full rounded-md border border-input bg-background px-3.5 text-base text-foreground outline-none lg:text-sm transition-colors focus:border-primary";

function Page() {
  const tx = useText();
  const { site } = useSite();
  const submit = useServerFn(createBooking);
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    try {
      const result = await submit({
        data: {
          service: String(data.get("service") ?? ""),
          bookingDate: String(data.get("bookingDate") ?? ""),
          timeSlot: String(data.get("timeSlot") ?? ""),
          propertyType: String(data.get("propertyType") ?? ""),
          location: String(data.get("location") ?? ""),
          notes: String(data.get("notes") ?? ""),
          name: String(data.get("name") ?? ""),
          phone: String(data.get("phone") ?? ""),
          email: String(data.get("email") ?? ""),
        },
      });
      setReference(result.reference);
      form.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error(error);
      toast.error(tx("Your booking was not sent. Please call or WhatsApp us instead."));
    } finally {
      setPending(false);
    }
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHero
        form
        image={heroImages.quote.src}
        imageAlt={heroImages.quote.alt}
        eyebrow="Booking"
        title="Book a Service"
        intro="Choose the service you need, pick a preferred date and time, and tell us where the work is. We confirm every booking before the team is dispatched."
      />

      <Section>
        {reference ? (
          <div className="mx-auto max-w-2xl rounded-lg border border-primary/30 bg-secondary p-8 text-center shadow-card">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {tx("Booking request received")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx("Your booking reference is")}{" "}
              <span className="font-bold text-primary">{reference}</span>
              {tx(
                ". We will contact you on the phone number you provided to confirm the date, time and details before the team is assigned.",
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground"
              >
                {tx("Call")} {site.phoneDisplay}
              </a>
              <Link
                to="/track"
                search={{ ref: reference }}
                className="inline-flex h-11 items-center rounded-md border border-primary px-5 text-sm font-bold text-primary"
              >
                {tx("Track this booking")}
              </Link>
              <button
                type="button"
                onClick={() => setReference(null)}
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-semibold text-foreground"
              >
                {tx("Make another booking")}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <form
              onSubmit={onSubmit}
              className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8"
            >
              <SectionHead eyebrow="Booking Form" title="Tell Us What You Need" />

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="service">
                    {tx("Service")}
                  </label>
                  <select id="service" name="service" required className={fieldClass}>
                    {servicesList.map((service) => (
                      <option key={service} value={service}>
                        {tx(service)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="bookingDate">
                    {tx("Preferred date")}
                  </label>
                  <input
                    id="bookingDate"
                    name="bookingDate"
                    type="date"
                    min={today}
                    required
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="timeSlot">
                    {tx("Preferred time")}
                  </label>
                  <select id="timeSlot" name="timeSlot" required className={fieldClass}>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {tx(slot)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="propertyType">
                    {tx("Property type")}
                  </label>
                  <select id="propertyType" name="propertyType" className={fieldClass}>
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {tx(type)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="location">
                    {tx("Location")}
                  </label>
                  <input
                    id="location"
                    name="location"
                    required
                    placeholder={tx("Area, estate or building")}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="name">
                    {tx("Full name")}
                  </label>
                  <input id="name" name="name" required className={fieldClass} />
                </div>

                <div>
                  <label className={labelClass} htmlFor="phone">
                    {tx("Phone number")}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder={tx("07xx xxx xxx")}
                    className={fieldClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="email">
                    {tx("Email address")}
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClass} />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="notes">
                    {tx("Details about the job")}
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={5}
                    placeholder={tx(
                      "Number of rooms, size of the premises, pest problem, or anything else we should know.",
                    )}
                    className="mt-2 w-full rounded-md border border-input bg-background p-3.5 text-base text-foreground outline-none lg:text-sm transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="mt-8 inline-flex h-12 items-center rounded-md bg-brand-red px-7 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90 disabled:opacity-60"
              >
                {pending ? tx("Sending…") : tx("Request Booking")}
              </button>
              <p className="mt-3 text-xs text-muted-foreground">
                {tx(
                  "A booking is confirmed once our team has spoken to you. Pricing is shared after we understand the job.",
                )}
              </p>
            </form>

            <aside className="space-y-5">
              <div className="rounded-lg border border-border bg-card p-6 shadow-card">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {tx("How Booking Works")}
                </h3>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li>{tx("1. Send the booking request with your preferred date and time.")}</li>
                  <li>{tx("2. We review the job and call you to confirm the details.")}</li>
                  <li>{tx("3. The date and time are confirmed and the team is assigned.")}</li>
                  <li>{tx("4. The work is carried out and reviewed with you.")}</li>
                </ol>
              </div>
              <div className="rounded-lg border border-border bg-secondary p-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {tx("Prefer to talk?")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tx("Call or WhatsApp us and we can take the booking over the phone.")}
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-4 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground"
                >
                  {site.phoneDisplay}
                </a>
              </div>
              <div className="rounded-lg border border-border bg-card p-6 shadow-card">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {tx("Need products instead?")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tx(
                    "Cleaning detergents and hygiene products can be ordered and paid for online.",
                  )}
                </p>
                <Link
                  to="/products"
                  className="mt-4 tap inline-flex items-center text-sm font-bold text-primary"
                >
                  {tx("Shop products")}
                </Link>
              </div>
            </aside>
          </div>
        )}
      </Section>

      <RelatedServices
        items={[
          {
            title: "Domestic Cleaning",
            text: "Routine, deep, move-in and move-out cleaning for homes and rentals.",
            to: "/cleaning/domestic",
          },
          {
            title: "Fumigation",
            text: "Inspection and treatment for pest problems in homes and businesses.",
            to: "/fumigation",
          },
          {
            title: "Movers",
            text: "Residential and commercial relocation with optional cleaning.",
            to: "/movers",
          },
        ]}
      />

      <CTABand
        title="Not Sure Which Service You Need?"
        text="Tell us about the property and we will advise on the right service before you book."
      />
    </>
  );
}
