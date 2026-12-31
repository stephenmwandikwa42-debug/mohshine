import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { HeroWipe } from "@/components/site/HeroWipe";
import { JobPlanner } from "@/components/site/JobPlanner";
import { ServiceDirectory } from "@/components/site/ServiceDirectory";
import { CTABand } from "@/components/site/ui";
import { heroImages, industryImages, productImages } from "@/lib/images";
import { packages, serviceExtras } from "@/lib/service-extras";
import { industries, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MOH SHINE | Cleaning, Fumigation, Staffing & Movers" },
      {
        name: "description",
        content:
          "MOH SHINE provides cleaning, fumigation, cleaning products, outsourced cleaning staff and moving services for homes, offices, institutions, construction sites and factories.",
      },
      { property: "og:title", content: "MOH SHINE | Cleaning, Fumigation, Staffing & Movers" },
      {
        property: "og:description",
        content:
          "Cleaning, pest control, cleaning products, cleaning personnel and moving services for homes, businesses and industrial facilities.",
      },
    ],
  }),
  component: Home,
});

const productPicks = [
  { name: "Floor Cleaner", slug: "floor-cleaner" },
  { name: "Dishwashing Liquid", slug: "dishwashing-liquid" },
  { name: "Toilet Cleaner", slug: "toilet-cleaner" },
  { name: "Degreaser", slug: "degreaser" },
];

const faqs = [
  serviceExtras.Cleaning.faqs[2],
  serviceExtras.Cleaning.faqs[0],
  serviceExtras["Domestic Movers"].faqs[0],
  serviceExtras.Fumigation.faqs[0],
  serviceExtras.Fumigation.faqs[2],
  serviceExtras.Cleaning.faqs[1],
].filter((faq) => faq !== undefined);

const h2 = "text-3xl font-semibold leading-[1.08] sm:text-4xl lg:text-5xl";
const textLink =
  "font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

function Home() {
  return (
    <>
      <section>
        <div className="container-page pb-10 pt-10 lg:pb-12 lg:pt-16">
          <h1 className="text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[clamp(4.5rem,7.2vw,6.75rem)]">
            Cleaned, fumigated <span className="lg:block">and moved by one team</span>
          </h1>
          <div className="mt-7 flex flex-col gap-7 lg:mt-9 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[50ch] text-lg leading-relaxed text-muted-foreground lg:text-xl">
              MOH SHINE looks after homes, workplaces and large facilities in Kenya, and makes the
              cleaning products it uses.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/quote" className="btn bg-brand-red text-white hover:bg-[#b32226]">
                Get a quote
              </Link>
              <Link
                to="/booking"
                className="btn border border-primary-dark text-primary-dark hover:bg-secondary"
              >
                Book a service
              </Link>
            </div>
          </div>
        </div>
        <HeroWipe />
        <p className="container-page pt-4 text-base text-muted-foreground">
          Drag the blade to wipe the glass. {site.tagline}
        </p>
      </section>

      <ServiceDirectory />

      <JobPlanner />

      <section className="py-16 lg:py-28">
        <div className="container-page">
          <h2 className={`max-w-3xl ${h2}`}>Packages that save you a second call</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pack) => (
              <div key={pack.name} className="flex flex-col border-t-2 border-primary-dark pt-5">
                <h3 className="text-2xl font-semibold">{pack.name.replace(/ Package$/, "")}</h3>
                <p className="mt-1 text-muted-foreground">{pack.forWho}</p>
                <ul className="mt-5 flex-1 divide-y divide-border border-y border-border">
                  {pack.includes.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/quote"
                  search={{
                    service: "combined",
                    property: pack.forWho,
                    details: `${pack.name}: ${pack.includes.join(", ")}.`,
                  }}
                  hash="quote-form"
                  className={`mt-5 ${textLink}`}
                >
                  Get a price for this package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-dark text-white">
        <div className="grid lg:grid-cols-2">
          <img
            src={heroImages.industrial.src}
            alt={heroImages.industrial.alt}
            width={1600}
            height={1000}
            loading="lazy"
            className="h-80 w-full object-cover lg:h-full"
          />
          <div className="px-5 py-16 lg:py-28 lg:pl-20 lg:pr-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
            <h2 className={h2}>Cleaning contracts for businesses and institutions</h2>
            <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-white/80">
              Set a schedule once. We can supply the cleaners, supervision, products and pest
              control, and arrange work around office hours or production.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                search={{
                  service: "commercial",
                  details: "I would like a site visit for a regular cleaning contract.",
                }}
                hash="quote-form"
                className="btn bg-white text-primary-dark hover:bg-secondary"
              >
                Request a site visit
              </Link>
              <Link to="/staffing" className="btn border border-white/40 hover:bg-white/10">
                Hire cleaning staff
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-28">
        <div className="container-page">
          <h2 className={`max-w-3xl ${h2}`}>Places we look after</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {industries.map((industry) => {
              const picture = industryImages[industry.title];
              return (
                <li key={industry.title}>
                  <Link to="/industries" className="group block">
                    {picture ? (
                      <img
                        src={picture.src}
                        alt={picture.alt}
                        width={900}
                        height={700}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : null}
                    <span className="mt-4 block text-xl font-semibold tracking-tight group-hover:text-primary">
                      {industry.title}
                    </span>
                    <span className="mt-1 hidden leading-relaxed text-muted-foreground sm:block">
                      {industry.text}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-16 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className={h2}>The products our cleaners use, delivered to you</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Buy for your home, or ask about bulk supply for a business or resale.
            </p>
            <Link to="/products" className="btn mt-8 bg-primary-dark text-white hover:bg-charcoal">
              Shop products
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:gap-6">
            {productPicks.map((product) => (
              <li key={product.slug}>
                <Link to="/products/$slug" params={{ slug: product.slug }} className="group block">
                  <img
                    src={productImages[product.name]?.src}
                    alt={productImages[product.name]?.alt ?? ""}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="mt-3 block text-lg font-semibold group-hover:text-primary">
                    {product.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className={h2}>Before you book</h2>
          <div className="border-t border-primary-dark">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus
                    className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[62ch] pb-6 text-lg leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Tell us what needs doing"
        text="Share the property, the problem or the moving date. We will advise on the next step and confirm the price before any work starts."
      />
    </>
  );
}
