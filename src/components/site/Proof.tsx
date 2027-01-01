import { MessageSquareQuote, Star } from "lucide-react";
import { useState } from "react";

import { Section, SectionHead } from "@/components/site/ui";
import { useExtras, useText } from "@/lib/content";
import type { Job, Review } from "@/lib/site-content";

/** Drag to compare. A real range input, so it also works with the keyboard and screen readers. */
export function BeforeAfter({ job }: { job: Job }) {
  const tx = useText();
  const [shown, setShown] = useState(50);
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
      <div className="relative aspect-4/3 touch-pan-y select-none overflow-hidden bg-secondary has-focus-visible:outline-3 has-focus-visible:outline-primary">
        <img
          src={job.after}
          alt={`${job.title}: ${tx("after")}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={job.before}
          alt={`${job.title}: ${tx("before")}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
          style={{ clipPath: `inset(0 ${100 - shown}% 0 0)` }}
        />
        <span className="absolute left-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-bold text-white">
          {tx("Before")}
        </span>
        <span className="absolute right-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-bold text-white">
          {tx("After")}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-lift"
          style={{ left: `${shown}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white font-bold text-primary shadow-lift">
            ‹ ›
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={shown}
          onChange={(event) => setShown(Number(event.target.value))}
          aria-label={`${tx("Compare before and after")}: ${job.title}`}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="p-5">
        <h3 className="font-display text-lg font-bold">{job.title}</h3>
        {job.area ? <p className="text-sm text-muted-foreground">{job.area}</p> : null}
        {job.note ? <p className="mt-2 text-sm leading-relaxed">{job.note}</p> : null}
      </figcaption>
    </figure>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-card">
      <MessageSquareQuote className="size-6 text-brand-gold" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 whitespace-pre-line leading-relaxed">
        {review.text}
      </blockquote>
      <figcaption className="mt-5 border-t border-border pt-4 text-sm">
        <span className="block font-bold">{review.name}</span>
        <span className="text-muted-foreground">
          {[review.service, review.area].filter(Boolean).join(", ")}
        </span>
      </figcaption>
    </figure>
  );
}

/** Shown only when there is something real to show. */
export function Reviews({ area, limit = 6 }: { area?: string; limit?: number }) {
  const tx = useText();
  const { reviews, business } = useExtras();
  const shown = (area ? reviews.filter((review) => review.area === area) : reviews).slice(0, limit);
  if (!shown.length && (area || !business.googleReviewUrl)) return null;
  return (
    <Section>
      <SectionHead
        eyebrow="Reviews"
        title={shown.length ? "What Our Customers Say" : "Have We Worked for You?"}
        {...(shown.length
          ? {}
          : { intro: "Tell others how it went. It takes a minute and helps us a lot." })}
      />
      {shown.length ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((review) => (
            <ReviewCard key={`${review.name}-${review.text}`} review={review} />
          ))}
        </div>
      ) : null}
      {business.googleReviewUrl ? (
        <a
          href={business.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-md border border-primary px-6 text-sm font-bold text-primary hover:bg-accent"
        >
          <Star className="size-4" aria-hidden="true" /> {tx("Review us on Google")}
        </a>
      ) : null}
    </Section>
  );
}
