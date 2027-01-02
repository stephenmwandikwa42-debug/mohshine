import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { serviceImages } from "@/lib/images";

import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import type { Picture } from "@/lib/images";
import { Img, useSite, useText } from "@/lib/content";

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
        "py-12 sm:py-16 lg:py-22",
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
  eyebrow,
  title,
  intro,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  const tx = useText();
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className={cn("eyebrow", invert && "text-brand-gold")}>{tx(eyebrow)}</p> : null}
      <h2
        className={cn(
          "mt-2 text-3xl font-extrabold leading-tight text-foreground sm:text-4xl",
          invert && "text-white",
        )}
      >
        {tx(title)}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-muted-foreground",
            invert && "text-white/75",
          )}
        >
          {tx(intro)}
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
  form = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  /** The page is a form: on phones the banner stays short, so the form is close to the top. */
  form?: boolean;
}) {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  return (
    <section key={title} className="relative overflow-hidden bg-primary-dark text-white">
      {image ? (
        <Img
          src={image}
          alt={imageAlt ?? ""}
          className="motion-settle absolute inset-0 size-full object-cover"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
        />
      ) : null}
      {/* Solid behind the words, clearing towards the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-primary-dark via-primary-dark/85 to-primary-dark/45 md:bg-linear-to-r md:via-primary-dark/80 md:via-45% md:to-primary-dark/5"
      />
      <div className={cn("relative container-page py-12 sm:py-16 lg:py-28", form && "max-sm:py-8")}>
        <p className="motion-rise eyebrow text-brand-gold">{tx(eyebrow)}</p>
        <h1 className="motion-rise mt-3 max-w-3xl text-4xl [--step:1] font-extrabold leading-[1.05] sm:text-5xl">
          {tx(title)}
        </h1>
        <p className="motion-rise mt-5 max-w-2xl text-base leading-relaxed text-white/80 [--step:2] sm:text-lg">
          {tx(intro)}
        </p>
        <div
          className={cn(
            "motion-rise mt-8 flex flex-wrap gap-3 [--step:3]",
            form && "max-sm:hidden",
          )}
        >
          <Link
            to="/quote"
            className="inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-md sm:flex-none bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
          >
            {tx("Get Quote")}
          </Link>
          <a
            href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/40 sm:flex-none bg-primary-dark/40 px-6 text-sm font-semibold transition-colors hover:bg-primary-dark/70"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> {tx("WhatsApp Us")}
          </a>
          <a
            href={site.phoneHref}
            className="hidden h-12 items-center gap-2 rounded-md border border-white/40 bg-primary-dark/40 sm:inline-flex px-6 text-sm font-semibold transition-colors hover:bg-primary-dark/70"
          >
            <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
          </a>
        </div>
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
  const tx = useText();
  return (
    <ul className={cn("grid content-start gap-2.5", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{tx(item)}</span>
        </li>
      ))}
    </ul>
  );
}

/** The photo along the top of a card. */
export function CardPhoto({ src, alt, className }: Picture & { className?: string }) {
  return (
    <Img
      src={src}
      alt={alt}
      width={900}
      height={600}
      loading="lazy"
      className={cn("h-40 w-full bg-secondary object-cover", className)}
    />
  );
}

export function InfoCard({
  title,
  children,
  className,
  image,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  image?: Picture | undefined;
}) {
  const tx = useText();
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift",
        className,
      )}
    >
      {image ? <CardPhoto {...image} /> : null}
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-foreground">{tx(title)}</h3>
        <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
      </div>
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
  const tx = useText();
  return (
    <div className="group relative flex overflow-hidden rounded-lg border border-border bg-card shadow-card transition-[box-shadow,border-color] hover:border-primary/40 hover:shadow-lift sm:flex-col">
      {image ? (
        <div className="w-32 shrink-0 overflow-hidden bg-secondary sm:h-48 sm:w-full">
          <Img
            src={image}
            alt={imageAlt ?? ""}
            width={900}
            height={600}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-display text-lg font-bold text-foreground">{tx(title)}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:line-clamp-none">
          {tx(text)}
        </p>
        <Link
          to={to}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary after:absolute after:inset-0 sm:mt-5"
        >
          {tx(cta)}{" "}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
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
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
  const tx = useText();
  const { site } = useSite();
  return (
    <section className="bg-primary-dark bg-linear-to-r from-primary-dark to-primary py-12 text-primary-foreground sm:py-16 lg:py-20">
      <div className="container-page flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{tx(title)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">{tx(text)}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/quote"
            className="inline-flex h-12 items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
          >
            {tx("Get Quote")}
          </Link>
          {showSiteVisit ? (
            <Link
              to="/quote"
              hash="quote-form"
              className="inline-flex h-12 items-center rounded-md bg-white px-6 text-sm font-bold text-primary-dark transition-colors hover:bg-white/90"
            >
              {tx("Request Site Visit")}
            </Link>
          ) : null}
          <a
            href={site.phoneHref}
            className="inline-flex h-12 items-center gap-2 rounded-md border border-white/40 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            <Phone className="size-4" aria-hidden="true" /> {tx("Call")}
          </a>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFab() {
  const tx = useText();
  const { whatsappLink } = useSite();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const { count } = useCart();
  return (
    <a
      href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tx("Chat with MOH SHINE on WhatsApp")}
      className={cn(
        "motion-ring fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 sm:right-5 sm:size-13",
        // On phones it would sit on top of the fields; the basket bar has its own WhatsApp button.
        /^\/(booking|quote|checkout|contact|track|estimate)/.test(path) && "max-sm:hidden",
        path === "/products" && count > 0 && "hidden",
      )}
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
