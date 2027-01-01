import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, MessageCircle } from "lucide-react";
import { useState } from "react";

import { PageHero, Section } from "@/components/site/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSite, useText } from "@/lib/content";
import { statuses, statusIndex } from "@/lib/enquiries";
import { heroImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { trackEnquiry } from "@/lib/shop.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track")({
  validateSearch: (search: Record<string, unknown>): { ref?: string } =>
    typeof search["ref"] === "string" ? { ref: search["ref"].slice(0, 20) } : {},
  head: () =>
    seo({
      path: "/track",
      title: "Track Your Booking or Order | MOH SHINE",
      description:
        "Check the progress of your MOH SHINE booking, product order or quote request with your reference number and phone number.",
      crumbs: [{ name: "Track a Booking", path: "/track" }],
    }),
  component: Page,
});

type Found = NonNullable<Awaited<ReturnType<typeof trackEnquiry>>>;

const steps = statuses.filter((status) => status.id !== "called" && status.id !== "cancelled");

const readable = (value: string) =>
  new Date(value).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  });

function Page() {
  const tx = useText();
  const { whatsappLink } = useSite();
  const { ref = "" } = Route.useSearch();
  const lookup = useServerFn(trackEnquiry);
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState<Found | null>(null);
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setFound(null);
    setMessage("");
    try {
      const result = await lookup({
        data: { reference: String(data.get("reference")), phone: String(data.get("phone")) },
      });
      if (result) setFound(result);
      else
        setMessage(
          "We found nothing with that reference and phone number. Check both, and use the phone number you gave us when you booked.",
        );
    } catch (error) {
      console.error(error);
      setMessage("We could not check right now. Please try again or send us a WhatsApp message.");
    } finally {
      setBusy(false);
    }
  }

  const position = found ? statusIndex(found.status) : -1;

  return (
    <>
      <PageHero
        form
        image={heroImages.contact.src}
        imageAlt={heroImages.contact.alt}
        eyebrow="Track"
        title="Where Is My Booking?"
        intro="Enter the reference we gave you and your phone number."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <form
            onSubmit={(event) => void onSubmit(event)}
            className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8"
          >
            <Label htmlFor="reference">{tx("Reference")}</Label>
            <Input
              id="reference"
              name="reference"
              required
              defaultValue={ref}
              maxLength={20}
              autoCapitalize="characters"
              autoComplete="off"
              placeholder="BK-1A2B3C4D"
              className="mt-2 uppercase"
            />
            <Label htmlFor="phone" className="mt-5 block">
              {tx("Phone number")}
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              maxLength={40}
              autoComplete="tel"
              placeholder={tx("07xx xxx xxx")}
              className="mt-2"
            />
            <Button type="submit" size="lg" disabled={busy} className="mt-6 h-12 w-full">
              {busy ? tx("Checking…") : tx("Check progress")}
            </Button>
          </form>

          <div aria-live="polite">
            {message ? (
              <div className="rounded-lg border border-border bg-secondary p-6">
                <p className="leading-relaxed">{tx(message)}</p>
                <a
                  href={whatsappLink("Hello MOH SHINE, please help me check my booking.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {tx("Ask on WhatsApp")}
                </a>
              </div>
            ) : null}
            {found ? (
              <div className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
                <h2 className="font-display text-xl font-bold">{tx(found.title)}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {tx("Sent on")} {readable(found.created_at)}
                  {found.day ? (
                    <>
                      <br />
                      {tx("Requested day")}: {readable(found.day)}
                      {found.slot ? ` (${tx(found.slot)})` : ""}
                    </>
                  ) : null}
                </p>
                {found.status === "cancelled" ? (
                  <p className="mt-5 font-semibold">
                    {tx("This has been cancelled. Contact us if that is not what you expected.")}
                  </p>
                ) : (
                  <ol className="mt-6">
                    {steps.map((step, index) => {
                      const reached = statusIndex(step.id) <= position;
                      return (
                        <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
                          {index < steps.length - 1 ? (
                            <span
                              aria-hidden="true"
                              className={cn(
                                "absolute left-[0.9375rem] top-8 h-[calc(100%-2rem)] w-0.5",
                                statusIndex(steps[index + 1]!.id) <= position
                                  ? "bg-primary"
                                  : "bg-border",
                              )}
                            />
                          ) : null}
                          <span
                            className={cn(
                              "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
                              reached
                                ? "border-primary bg-primary text-white"
                                : "border-border text-transparent",
                            )}
                          >
                            <Check className="size-4" aria-hidden="true" />
                          </span>
                          <span
                            className={cn(
                              "pt-1 font-semibold",
                              !reached && "font-normal text-muted-foreground",
                            )}
                          >
                            {tx(step.customer)}
                            {step.id === "new" && found.status === "called" ? (
                              <span className="block text-sm font-normal text-muted-foreground">
                                {tx("We are confirming the details")}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
