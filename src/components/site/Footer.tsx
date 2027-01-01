import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

import brandMark from "@/assets/moh-shine-mark.webp";
import { industries, services } from "@/lib/site";
import { Img, useSite, useText } from "@/lib/content";

export function Footer() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  return (
    <footer className="mt-0 bg-charcoal text-charcoal-foreground">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-12 lg:grid-cols-4 lg:gap-10 lg:py-14">
        <div className="col-span-2 md:col-span-1">
          <Link
            to="/"
            className="inline-flex items-center gap-3"
            aria-label={`${site.shortName} home`}
          >
            <Img
              src={brandMark}
              alt=""
              width={64}
              height={64}
              loading="lazy"
              className="size-16 shrink-0 object-contain"
            />
            <span>
              <span className="block font-display text-xl font-extrabold">{tx("MOH SHINE")}</span>
              <span className="mt-1 block text-xs font-semibold uppercase text-brand-gold">
                {tx("Moh-Shine Cleaners Movers & Fumigation")}
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {tx(
              "Cleaning, fumigation, cleaning products, outsourced cleaning staff and moving services for homes, businesses, institutions, construction projects and industrial facilities.",
            )}
          </p>
          <p className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
            {site.tagline}
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">
            {tx("Services")}
          </h2>
          <ul className="mt-2 text-sm lg:mt-4 lg:space-y-2 text-white/70">
            {services.map((service) => (
              <li key={service.to}>
                <Link to={service.to} className="tap transition-colors hover:text-white">
                  {tx(service.title)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/cleaning/specialist" className="tap transition-colors hover:text-white">
                {tx("Specialist Cleaning")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">
            {tx("Industries")}
          </h2>
          <ul className="mt-2 text-sm lg:mt-4 lg:space-y-2 text-white/70">
            {industries.map((industry) => (
              <li key={industry.title}>
                <Link to="/industries" className="tap transition-colors hover:text-white">
                  {tx(industry.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">
            {tx("Contact")}
          </h2>
          <ul className="mt-2 text-sm lg:mt-4 lg:space-y-3 text-white/70">
            <li>
              <a
                href={site.phoneHref}
                className="flex min-h-11 items-center gap-2 hover:text-white lg:min-h-0"
              >
                <Phone className="size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 hover:text-white lg:min-h-0"
              >
                <MessageCircle className="size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                {tx("WhatsApp")} {site.whatsappDisplay}
              </a>
            </li>
            {site.emailHref ? (
              <li className="flex min-h-11 items-center gap-2 lg:min-h-0">
                <Mail className="size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                {site.emailDisplay}
              </li>
            ) : null}
            {!site.addressDisplay.includes("to be confirmed") ? (
              <li className="flex min-h-11 items-center gap-2 lg:min-h-0">
                <MapPin className="size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                {site.addressDisplay}
              </li>
            ) : null}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/quote"
              className="inline-flex h-11 items-center rounded-md bg-brand-red px-4 text-sm font-bold text-brand-red-foreground transition-colors hover:bg-brand-red/90"
            >
              {tx("Get Quote")}
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center rounded-md border border-white/25 px-4 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              {tx("Contact")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {tx("©")} {new Date().getFullYear()}{" "}
            {tx("Moh-Shine Cleaners Movers & Fumigation. All rights reserved.")}
          </p>
          <div className="flex flex-wrap gap-x-5 pr-16">
            <Link to="/our-work" className="tap hover:text-white">
              {tx("Our Work")}
            </Link>
            <Link to="/blog" className="tap hover:text-white">
              {tx("Blog")}
            </Link>
            <Link to="/estimate" className="tap hover:text-white">
              {tx("Price Estimate")}
            </Link>
            <Link to="/track" className="tap hover:text-white">
              {tx("Track a Booking")}
            </Link>
            <Link to="/refer" className="tap hover:text-white">
              {tx("Tell a Friend")}
            </Link>
            <Link to="/quote" className="tap hover:text-white">
              {tx("Request Site Visit")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
