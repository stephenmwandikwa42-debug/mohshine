import { Link } from "@tanstack/react-router";
import { Check, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { serviceImages } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "dark";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 lg:py-28",
        tone === "muted" && "bg-secondary",
        tone === "dark" && "bg-primary-dark text-white",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHead({
  title,
  intro,
  align = "left",
  invert = false,
}: {
  /** Kept so existing pages can describe the section; it is not displayed. */
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <h2
        className={cn(
          "text-3xl font-semibold leading-[1.08] text-foreground sm:text-4xl lg:text-5xl",
          invert && "text-white",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 max-w-[62ch] text-lg leading-relaxed text-muted-foreground",
            invert && "text-white/80",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  /** For pages that are a form: title and intro only, so the form is on the first screen. */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <section className="bg-primary-dark text-white">
        <div className="container-page py-12 lg:py-16">
          <h1 className="text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/80">{intro}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-primary-dark text-white">
      <div className={cn("grid", image && "lg:grid-cols-2")}>
        <div className="flex flex-col justify-center px-5 py-14 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))] lg:pr-16">
          {eyebrow !== title ? <p className="text-white/70">{eyebrow}</p> : null}
          <h1 className="mt-2 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-white/80">{intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/quote" className="btn bg-brand-red text-white hover:bg-[#b32226]">
              Get a quote
            </Link>
            <a
              href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/40 hover:bg-white/10"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
          <p className="mt-6 text-white/70">
            Or call{" "}
            <a
              href={site.phoneHref}
              className="font-semibold text-white underline underline-offset-4"
            >
              {site.phoneDisplay}
            </a>
          </p>
        </div>
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? ""}
            width={1600}
            height={1000}
            className="h-72 w-full object-cover sm:h-96 lg:h-full lg:max-h-[42rem]"
            loading="eager"
          />
        ) : null}
      </div>
    </section>
  );
}

export function CheckList({
  items,
  columns = 1,
  className,
}: {
  items: string[];
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-2.5", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed">
          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function InfoCard({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-t-2 border-primary-dark pt-5", className)}>
      <h3 className="font-display text-xl font-semibold text-foreground">{title}</h3>
      <div className="mt-3 text-base leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

export function LinkCard({
  title,
  text,
  to,
  cta = "View Service",
  image,
  imageAlt,
}: {
  title: string;
  text: string;
  to: string;
  cta?: string;
  image?: string | undefined;
  imageAlt?: string | undefined;
}) {
  return (
    <Link to={to} className="group flex flex-col">
      {image ? (
        <span className="block overflow-hidden bg-secondary">
          <img
            src={image}
            alt={imageAlt ?? ""}
            width={900}
            height={600}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </span>
      ) : null}
      <span className="flex flex-1 flex-col pt-5">
        <span className="font-display text-xl font-semibold tracking-tight text-foreground">
          {title}
        </span>
        <span className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{text}</span>
        <span className="mt-4 font-semibold text-primary underline decoration-primary/30 underline-offset-4 group-hover:decoration-primary">
          {cta}
        </span>
      </span>
    </Link>
  );
}

export function RelatedServices({
  items,
}: {
  items: { title: string; text: string; to: string; cta?: string }[];
}) {
  return (
    <Section tone="muted">
      <SectionHead
        eyebrow="Related Services"
        title="Services You May Also Need"
        intro="Related work can be arranged with the same team instead of dealing with several providers."
      />
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <LinkCard
            key={item.to}
            {...item}
            image={serviceImages[item.to]?.src}
            imageAlt={serviceImages[item.to]?.alt}
          />
        ))}
      </div>
    </Section>
  );
}

export function CTABand({
  title = "Request a Quote",
  text = "Tell us the service, property type and location. We will respond with the next step.",
  showSiteVisit = true,
}: {
  title?: string;
  text?: string;
  showSiteVisit?: boolean;
}) {
  return (
    <section className="bg-primary-dark py-16 text-white lg:py-24">
      <div className="container-page grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-3xl font-semibold leading-[1.05] sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link to="/quote" className="btn bg-brand-red text-white hover:bg-[#b32226]">
            Get a quote
          </Link>
          {showSiteVisit ? (
            <Link
              to="/quote"
              hash="quote-form"
              className="btn bg-white text-primary-dark hover:bg-secondary"
            >
              Request a site visit
            </Link>
          ) : null}
          <a href={site.phoneHref} className="btn border border-white/40 hover:bg-white/10">
            <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Phones get a fixed call / WhatsApp / quote bar; larger screens get one WhatsApp button. */
export function ContactBar() {
  const chat = whatsappLink("Hello MOH SHINE, I would like to ask about your services.");
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        <a
          href={site.phoneHref}
          className="flex min-h-14 items-center justify-center gap-2 font-semibold text-foreground"
        >
          <Phone className="size-4" aria-hidden="true" /> Call
        </a>
        <a
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-2 border-x border-border font-semibold text-foreground"
        >
          <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
        </a>
        <Link
          to="/quote"
          className="flex min-h-14 items-center justify-center bg-brand-red font-semibold text-white"
        >
          Get a quote
        </Link>
      </div>
      <a
        href={chat}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MOH SHINE on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#0f7a3d] text-white shadow-lift hover:bg-[#0b6331] md:flex"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>
    </>
  );
}
