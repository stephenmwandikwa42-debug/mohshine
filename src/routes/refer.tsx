import { createFileRoute } from "@tanstack/react-router";
import { Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { PageHero, Section, SectionHead } from "@/components/site/ui";
import { Button } from "@/components/ui/button";
import { useExtras, useText } from "@/lib/content";
import { heroImages } from "@/lib/images";
import { SITE_URL, seo } from "@/lib/seo";

export const Route = createFileRoute("/refer")({
  head: () =>
    seo({
      path: "/refer",
      title: "Tell a Friend About MOH SHINE",
      description:
        "Know someone moving house or looking for cleaning or fumigation in Nairobi? Share MOH SHINE with them on WhatsApp in one tap.",
      crumbs: [{ name: "Tell a Friend", path: "/refer" }],
    }),
  component: Page,
});

function Page() {
  const tx = useText();
  const { referralOffer } = useExtras().business;
  const message = `${tx(
    "I recommend MOH SHINE for cleaning, fumigation and moving in Nairobi. You can see their services and ask for a price here:",
  )} ${SITE_URL}`;

  return (
    <>
      <PageHero
        form
        image={heroImages.about.src}
        imageAlt={heroImages.about.alt}
        eyebrow="Tell a Friend"
        title="Know Someone Who Needs Us?"
        intro="Send them our website on WhatsApp. They can see our services and ask for a price themselves."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead eyebrow="Share" title="Send This Message" />
            <p className="mt-6 break-words rounded-lg border border-border bg-secondary p-5 leading-relaxed">
              {message}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/90 sm:flex-none"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> {tx("Share on WhatsApp")}
              </a>
              <Button
                type="button"
                variant="outline"
                className="h-12 flex-1 sm:flex-none"
                onClick={() =>
                  navigator.clipboard.writeText(message).then(
                    () => toast.success(tx("Message copied")),
                    () => toast.error(tx("Could not copy. Select the message and copy it.")),
                  )
                }
              >
                <Copy /> {tx("Copy")}
              </Button>
            </div>
          </div>
          {referralOffer ? (
            <div className="rounded-lg border border-border border-t-4 border-t-brand-gold bg-card p-6 shadow-card sm:p-8">
              <h2 className="font-display text-xl font-bold">{tx("Our thank-you")}</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed">{referralOffer}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                {tx("Ask your friend to mention your name when they book.")}
              </p>
            </div>
          ) : null}
        </div>
      </Section>
    </>
  );
}
