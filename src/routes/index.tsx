import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  Boxes,
  Building2,
  ClipboardCheck,
  CalendarClock,
  House,
  Sparkles,
  Users,
  Layers,
  ListChecks,
  ShieldCheck,
  MessageCircle,
  Calculator,
  CalendarDays,
  PackageSearch,
} from "lucide-react";

import { cardImages, heroImages, industryImages, productImages, serviceImages } from "@/lib/images";
import { industries, services } from "@/lib/site";
import {
  CardPhoto,
  CTABand,
  CheckList,
  LinkCard,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { Reviews } from "@/components/site/Proof";
import { PackagesSection, ServiceFinder } from "@/components/site/ServiceFinder";
import { Img, useSite, useText } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      path: "/",
      title: "Cleaning, Fumigation & Movers in Nairobi | MOH SHINE",
      description:
        "House and office cleaning, fumigation, movers, cleaning staff and cleaning products in Nairobi. One team for the whole job. Call or WhatsApp MOH SHINE for a quote.",
    }),
  component: Home,
});

const tools = [
  {
    icon: Calculator,
    title: "Price Estimate",
    text: "Pick your home size and services, and send us the list.",
    to: "/estimate",
  },
  {
    icon: CalendarDays,
    title: "Regular Cleaning Plans",
    text: "Weekly, every two weeks or monthly, at home or at the office.",
    to: "/plans",
  },
  {
    icon: ListChecks,
    title: "Moving Checklist",
    text: "Tick off every step, from four weeks before to the first night.",
    to: "/moving-checklist",
  },
  {
    icon: PackageSearch,
    title: "Track a Booking",
    text: "See where your booking, order or quote request has reached.",
    to: "/track",
  },
];

const packages = [
  {
    title: "Fresh Start",
    suitable: "People moving into another home.",
    includes: ["Moving", "Move-In Cleaning", "Optional Fumigation"],
    cta: "Plan Your Move",
  },
  {
    title: "Complete Move",
    suitable: "Clients leaving one property and moving into another.",
    includes: ["Moving", "Move-Out Cleaning", "Move-In Cleaning"],
    cta: "Get Moving Quote",
  },
  {
    title: "Move Ready",
    suitable: "Move your belongings and leave the property clean for handover.",
    includes: ["Moving", "Move-Out Cleaning"],
    cta: "Get Quote",
  },
  {
    title: "Move, Clean & Fumigate",
    suitable: "Prepare the new property before furniture and belongings are fully arranged.",
    includes: ["Moving", "Move-In Cleaning", "Fumigation"],
    cta: "Get Quote",
  },
  {
    title: "Property Handover",
    suitable: "Contractors, developers and homeowners.",
    includes: ["Post-Construction Cleaning", "Final Detailing", "Optional Fumigation"],
    cta: "Request Site Visit",
  },
  {
    title: "Office Care",
    suitable: "Offices and commercial premises with ongoing cleaning needs.",
    includes: ["Scheduled Cleaning", "Cleaning Staff", "Cleaning Products", "Pest Control"],
    cta: "Request Contract Quote",
  },
  {
    title: "Factory Care",
    suitable: "Factories and production facilities.",
    includes: [
      "Industrial Cleaning",
      "Cleaning Staff",
      "Pest Control",
      "Industrial Cleaning Products",
    ],
    cta: "Discuss Facility Needs",
  },
];

const whyUs = [
  {
    icon: ClipboardCheck,
    title: "Site Assessment",
    text: "We can visit larger jobs first, so we bring the right team, equipment and products.",
  },
  {
    icon: Users,
    title: "Trained Teams",
    text: "We choose the team to suit your property and the type of work.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    text: "We work around your household routine, office hours, production schedule or handover date.",
  },
  {
    icon: Layers,
    title: "Multiple Services",
    text: "Cleaning, fumigation, moving, staff and products from one company, with one point of contact.",
  },
  {
    icon: ListChecks,
    title: "Clear Scope",
    text: "You know what is included, and what it costs, before we begin.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Check",
    text: "We review larger jobs before we finish, to catch any area that needs more attention.",
  },
];

const steps = [
  {
    no: "01",
    title: "Tell Us What You Need",
    text: "Tell us the service, property type, location and the date you prefer.",
  },
  {
    no: "02",
    title: "Assessment",
    text: "If the job needs it, we visit or ask for photos to understand the work.",
  },
  { no: "03", title: "Quotation", text: "You receive a price based on the actual work required." },
  {
    no: "04",
    title: "Planning",
    text: "We agree the date and organise the team and equipment.",
  },
  { no: "05", title: "Service", text: "Our team arrives and carries out the agreed work." },
  { no: "06", title: "Review", text: "We go through the finished work with you before we leave." },
];

const productCategories = [
  "Multipurpose Cleaner",
  "Dishwashing Liquid",
  "Hand Wash",
  "Floor Cleaner",
  "Toilet Cleaner",
  "Glass Cleaner",
  "Degreaser",
  "Disinfectant",
  "Laundry Products",
  "Heavy-Duty Cleaning Products",
];

const productPicks = ["Floor Cleaner", "Toilet Cleaner"];

const heroServiceGroups = [
  {
    icon: House,
    title: "Homes",
    detail: "Domestic cleaning & movers",
    to: "/cleaning/domestic",
  },
  {
    icon: Building2,
    title: "Workplaces",
    detail: "Commercial cleaning & staff",
    to: "/cleaning/commercial",
  },
  {
    icon: Boxes,
    title: "Large Sites",
    detail: "Industrial & post-construction",
    to: "/cleaning/industrial",
  },
  {
    icon: Sparkles,
    title: "Specialist Care",
    detail: "Fumigation, specialist cleaning & products",
    to: "/cleaning/specialist",
  },
] as const;

function Home() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  return (
    <>
      {/* HERO */}
      <section className="bg-secondary py-5 sm:py-8 lg:py-10">
        <div className="container-page">
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lift lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(22rem,2fr)]">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
              <p className="motion-rise eyebrow">
                {tx("Cleaning, fumigation and moving in Nairobi")}
              </p>
              <h1 className="motion-rise mt-4 max-w-2xl text-4xl [--step:1] font-extrabold leading-[1.08] text-foreground sm:text-5xl">
                {tx("Complete Cleaning.")}
                <br />
                <span className="text-primary">{tx("One Reliable Team.")}</span>
              </h1>
              <p className="motion-rise mt-5 max-w-xl text-base [--step:2] leading-relaxed text-muted-foreground sm:text-lg">
                {tx(
                  "We clean, fumigate and move homes, offices and large facilities, and we make the cleaning products our teams use.",
                )}
              </p>

              <div className="motion-rise mt-7 flex gap-2 [--step:3] sm:gap-3">
                <Link
                  to="/booking"
                  className="inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-md sm:flex-none bg-primary-dark px-2 sm:px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-dark/90"
                >
                  {tx("Book a Service")}
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-md border border-border bg-background px-2 sm:flex-none sm:px-6 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
                >
                  {tx("Get a Quote")}
                </Link>
                <a
                  href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tx("Ask about our services on WhatsApp")}
                  className="hidden size-12 items-center justify-center rounded-md border sm:inline-flex border-border text-primary-dark transition-colors hover:bg-secondary"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-9 border-t border-border pt-6">
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {tx("Our service range")}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4">
                  {heroServiceGroups.map(({ icon: Icon, title, detail, to }, index) => (
                    <Link
                      key={title}
                      to={to}
                      className="motion-rise group min-w-0"
                      style={{ "--step": index + 4 } as CSSProperties}
                    >
                      <span className="flex size-11 items-center justify-center rounded-md bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-5.5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="mt-3 block text-sm font-bold text-foreground group-hover:text-primary">
                        {tx(title)}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {tx(detail)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative min-h-72 overflow-hidden bg-primary-dark lg:min-h-[38rem]">
              <Img
                src={heroImages.home.src}
                alt={heroImages.home.alt}
                fetchPriority="high"
                sizes="(min-width: 64rem) 40vw, 100vw"
                width={1600}
                height={1000}
                className="motion-settle absolute inset-0 size-full object-cover"
              />
              <div className="motion-shine" aria-hidden="true" />
              <div
                className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-6 bottom-6 border-l-2 border-brand-gold pl-4 sm:inset-x-8 sm:bottom-8">
                <p className="font-display text-lg font-bold text-primary-foreground">
                  {site.tagline}
                </p>
                <p className="mt-1 text-sm text-primary-foreground/80">
                  {tx("Homes • Offices • Institutions • Industrial facilities")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="border-y border-border bg-background">
        <ul className="container-page grid grid-cols-2 gap-4 py-5 text-sm font-semibold text-foreground lg:grid-cols-4">
          {[
            "Trained, uniformed teams",
            "Our own manufactured products",
            "Price confirmed before work",
            "Quick WhatsApp response",
          ].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {tx(t)}
            </li>
          ))}
        </ul>
      </div>

      <ServiceFinder />

      {/* SERVICES */}
      <Section id="services" tone="muted">
        <SectionHead
          eyebrow="What We Do"
          title="Services"
          intro="Choose one service or combine several. We work in homes, offices, institutions, construction sites and factories."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <LinkCard
              key={service.to}
              {...service}
              image={serviceImages[service.to]?.src}
              imageAlt={serviceImages[service.to]?.alt}
            />
          ))}
        </div>
      </Section>

      <PackagesSection />

      {/* ABOUT */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="About Us"
              title="One Company. Multiple Solutions."
              intro="Moving house usually means calling a mover, a cleaner and a fumigator. With MOH SHINE you call once. We handle cleaning, pest control, moving, cleaning staff and cleaning products, and arrange them to work together."
            />
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-5">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                  {tx("Someone moving home")}
                </h3>
                <CheckList
                  className="mt-3"
                  items={["Moving", "Move-out cleaning", "Move-in cleaning", "Fumigation"]}
                />
              </div>
              <div className="rounded-lg border border-border bg-card p-5">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                  {tx("A factory")}
                </h3>
                <CheckList
                  className="mt-3"
                  items={[
                    "Industrial cleaning",
                    "Cleaning staff",
                    "Pest control",
                    "Cleaning products",
                  ]}
                />
              </div>
            </div>
            <Link
              to="/about"
              className="mt-7 tap inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
            >
              {tx("About Us")} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Img
            src={heroImages.about.src}
            alt={heroImages.about.alt}
            width={1600}
            height={1000}
            loading="lazy"
            className="w-full rounded-lg object-cover shadow-lift"
          />
        </div>
      </Section>

      {/* SERVICE BUNDLES */}
      <Section>
        <SectionHead
          eyebrow="Service Packages"
          title="Services That Work Together"
          intro="Pick the package closest to your situation. We adjust it to your property and confirm the price before work starts."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pack) => (
            <div
              key={pack.title}
              className="group/pack flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow last:sm:col-span-full last:lg:flex-row hover:shadow-lift"
            >
              {cardImages[pack.title] ? (
                <CardPhoto
                  {...cardImages[pack.title]!}
                  className="group-last/pack:lg:h-auto group-last/pack:lg:w-56 group-last/pack:lg:shrink-0"
                />
              ) : null}
              <div className="flex flex-1 flex-col p-6 group-last/pack:lg:grid group-last/pack:lg:grid-cols-[1fr_1.6fr_auto] group-last/pack:lg:items-center group-last/pack:lg:gap-x-10">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {tx(pack.title)}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{tx(pack.suitable)}</p>
                </div>
                <CheckList
                  className="mt-4 flex-1 group-last/pack:lg:mt-0 group-last/pack:lg:grid-cols-2"
                  items={pack.includes}
                />
                <Link
                  to="/quote"
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 group-last/pack:lg:mt-0"
                >
                  {tx(pack.cta)}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* WHY US */}
      <Section tone="muted">
        <SectionHead eyebrow="Why MOH SHINE" title="Reliable From Start to Finish" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex gap-4 rounded-lg border border-border bg-card p-5 shadow-card sm:block sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-brand-gold/15 text-brand-gold-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base sm:mt-4 font-bold text-foreground">
                  {tx(title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(text)}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Reviews />

      {/* PROCESS */}
      <Section>
        <SectionHead eyebrow="How It Works" title="From Request to Completion" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.no} className="rounded-lg border-l-4 border-primary bg-secondary p-5">
              <span className="font-display text-xs font-extrabold tracking-widest text-brand-red">
                {tx("STEP")} {tx(step.no)}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-foreground">
                {tx(step.title)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {tx(step.text)}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* TOOLS */}
      <Section tone="muted">
        <SectionHead
          eyebrow="Useful Tools"
          title="Plan It Yourself"
          intro="Quick things you can do here before you call us."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(({ icon: Icon, title, text, to }) => (
            <Link
              key={to}
              to={to}
              className="flex gap-4 rounded-lg border border-border bg-card p-5 shadow-card transition-shadow hover:border-primary/40 hover:shadow-lift sm:block sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="block">
                <span className="block font-display text-base font-bold text-foreground sm:mt-4">
                  {tx(title)}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  {tx(text)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FOR BUSINESS */}
      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="For Business"
              title="Ongoing Cleaning Support"
              intro="Set up regular cleaning once and let us keep to the schedule. We can supply the cleaners, supervision, products and pest control under one contract."
              invert
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex h-12 items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
              >
                {tx("Request Site Visit")}
              </Link>
              <Link
                to="/quote"
                className="inline-flex h-12 items-center rounded-md bg-white px-6 text-sm font-bold text-primary-dark transition-colors hover:bg-white/90"
              >
                {tx("Request Contract Quote")}
              </Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-brand-gold">
                {tx("Support can include")}
              </h3>
              <CheckList
                className="mt-3 text-white/85 [&_svg]:text-brand-gold"
                items={[
                  "Routine cleaning",
                  "Dedicated cleaners",
                  "Cleaning supervision",
                  "Deep cleaning",
                  "Cleaning products",
                  "Pest control",
                  "Periodic specialist cleaning",
                ]}
              />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-brand-gold">
                {tx("Suitable for")}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                {[
                  "Offices",
                  "Apartment buildings",
                  "Schools",
                  "Factories",
                  "Warehouses",
                  "Hotels",
                  "Restaurants",
                  "Shops",
                  "Institutions",
                  "Property managers",
                ].map((item) => (
                  <li key={item}>{tx(item)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section>
        <SectionHead eyebrow="Who We Serve" title="Industries" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
            >
              {industryImages[industry.title] ? (
                <Img
                  src={industryImages[industry.title]!.src}
                  alt={industryImages[industry.title]!.alt}
                  width={900}
                  height={700}
                  loading="lazy"
                  className="h-28 w-full object-cover sm:h-44"
                />
              ) : null}
              <div className="p-4 sm:p-6">
                <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                  {tx(industry.title)}
                </h3>
                <p className="mt-3 hidden text-sm sm:block leading-relaxed text-muted-foreground">
                  {tx(industry.text)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/industries"
          className="mt-8 tap inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
        >
          {tx("View Industries")} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* PROPERTY MANAGERS + CONSTRUCTION */}
      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <CardPhoto {...industryImages["Property Managers"]!} className="h-52" />
            <div className="p-7">
              <p className="eyebrow">{tx("Property Management")}</p>
              <h2 className="mt-2 text-2xl font-extrabold text-foreground">
                {tx("Support for Managed Properties")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tx(
                  "Keep every unit and common area clean, pest-free and ready for the next tenant. We can help with:",
                )}
              </p>
              <CheckList
                className="mt-4"
                columns={2}
                items={[
                  "Common-area cleaning",
                  "Cleaning personnel",
                  "Pest control",
                  "Move-out cleaning",
                  "Move-in cleaning",
                  "Cleaning product supply",
                  "Deep cleaning between occupants",
                ]}
              />
              <Link
                to="/industries"
                className="mt-6 tap inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
              >
                {tx("Property Services")} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <CardPhoto {...heroImages.postConstruction} className="h-52" />
            <div className="p-7">
              <p className="eyebrow">{tx("Construction")}</p>
              <h2 className="mt-2 text-2xl font-extrabold text-foreground">
                {tx("Ready for Handover")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tx(
                  "Building work leaves fine dust, paint marks, cement residue and debris behind. We clear it for contractors, developers, designers and owners, so the space is ready for inspection or moving in.",
                )}
              </p>
              <CheckList
                className="mt-4"
                columns={2}
                items={[
                  "Post-construction cleaning",
                  "Final detailing",
                  "Cleaning personnel",
                  "Cleaning product supply",
                  "Optional fumigation",
                ]}
              />
              <Link
                to="/cleaning/post-construction"
                className="mt-6 tap inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
              >
                {tx("Request Site Visit")} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* PRODUCTS */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Products"
              title="Cleaning Products"
              intro="We make the products our own cleaners use. Order for your home, or ask for a bulk price for your business or institution."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {productCategories.map((category) => (
                <span
                  key={category}
                  className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground"
                >
                  {tx(category)}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                {tx("View Products")}
              </Link>
              <Link
                to="/quote"
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-bold text-foreground hover:bg-secondary"
              >
                {tx("Request Bulk Quote")}
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
              {productPicks.map((name) => (
                <Img
                  key={name}
                  src={productImages[name]?.src}
                  alt={productImages[name]?.alt ?? ""}
                  width={900}
                  height={700}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-secondary p-7">
            <p className="eyebrow">{tx("Movers")}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-foreground">
              {tx("Moving Without the Cleaning Stress")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx(
                "We move your belongings, clean the place you are leaving and prepare the one you are moving into.",
              )}
            </p>
            <Img
              src={heroImages.movers.src}
              alt={heroImages.movers.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="mt-5 w-full rounded-md object-cover"
            />
            <CheckList
              className="mt-5"
              columns={2}
              items={[
                "Moving only",
                "Moving + move-out cleaning",
                "Moving + move-in cleaning",
                "Moving + cleaning + fumigation",
              ]}
            />
            <Link
              to="/movers"
              className="mt-6 tap inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
            >
              {tx("Moving Services")} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* FUMIGATION STRIP */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Img
            src={heroImages.fumigation.src}
            alt={heroImages.fumigation.alt}
            width={1600}
            height={1000}
            loading="lazy"
            className="w-full rounded-lg object-cover shadow-card"
          />
          <div>
            <SectionHead
              eyebrow="Fumigation"
              title="Pest Problems Handled Properly"
              intro="Bedbugs, cockroaches, termites, rats and mosquitoes. We inspect first, treat the affected areas, tell you when it is safe to return, and advise on keeping them away."
            />
            <Link
              to="/fumigation"
              className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              {tx("View Service")}
            </Link>
          </div>
        </div>
      </Section>

      {/* OUR WORK */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Our Work"
              title="Recent Work"
              intro="Photos and details of completed jobs are added here as they become available."
            />
            <Link
              to="/our-work"
              className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              {tx("View Our Work")}
            </Link>
          </div>
          <Img
            src={heroImages.ourWork.src}
            alt={heroImages.ourWork.alt}
            width={1600}
            height={1000}
            loading="lazy"
            className="w-full rounded-lg object-cover shadow-card"
          />
        </div>
      </Section>

      <CTABand
        title="What Do You Need Done?"
        text="Tell us about the property, the pest problem or the move. We will advise on the next step and confirm the price before any work starts."
      />
    </>
  );
}
