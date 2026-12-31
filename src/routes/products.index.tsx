import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { BasketBar, ProductShop } from "@/components/site/ProductShop";
import {
  CTABand,
  CheckList,
  PageHero,
  RelatedServices,
  Section,
  SectionHead,
} from "@/components/site/ui";
import { heroImages } from "@/lib/images";
import { listProducts } from "@/lib/shop.functions";

import { useSite, useText } from "@/lib/content";

export const Route = createFileRoute("/products/")({
  loader: () => listProducts(),
  head: () => ({
    meta: [
      { title: "Products | Moh-Shine Cleaners Movers & Fumigation" },
      {
        name: "description",
        content:
          "Cleaning detergents and hygiene products manufactured and supplied for homes, businesses, institutions and professional cleaning operations by MOH SHINE.",
      },
      { property: "og:title", content: "Products | Moh-Shine Cleaners Movers & Fumigation" },
      {
        property: "og:description",
        content:
          "Cleaning detergents and hygiene products manufactured and supplied for homes, businesses, institutions and professional cleaning operations by MOH SHINE.",
      },
    ],
  }),
  component: Page,
});

const bulkTargets = [
  "Cleaning companies",
  "Hotels",
  "Restaurants",
  "Schools",
  "Offices",
  "Property managers",
  "Factories",
  "Institutions",
];

const orderSteps = [
  { title: "Fill Your Basket", text: "Add products and set the quantities you need." },
  { title: "Send the Order", text: "Check out on the website, or send your basket on WhatsApp." },
  {
    title: "We Confirm",
    text: "We contact you to confirm the price, the delivery and your location.",
  },
  {
    title: "Pay and Receive",
    text: "Pay by M-Pesa once confirmed. We dispatch after payment is received.",
  },
];

function Page() {
  const tx = useText();
  const { whatsappLink } = useSite();
  const products = Route.useLoaderData();

  return (
    <>
      <PageHero
        image={heroImages.products.src}
        imageAlt={heroImages.products.alt}
        eyebrow="Products"
        title="Products"
        intro="Detergents and hygiene products we make ourselves, for homes, businesses and institutions. Order online or on WhatsApp."
      />

      <Section id="shop">
        <SectionHead
          eyebrow="Shop"
          title="Our Products"
          intro="Choose where you are cleaning, or search for the job. Add what you need straight to your basket."
        />
        <ProductShop products={products} />
      </Section>

      <Section tone="muted">
        <SectionHead eyebrow="How Ordering Works" title="From Basket to Your Door" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((step, index) => (
            <li key={step.title} className="rounded-lg border-l-4 border-primary bg-card p-5">
              <span className="font-display text-xs font-extrabold tracking-widest text-brand-red">
                {tx("STEP")} {String(index + 1).padStart(2, "0")}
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

      <Section>
        <SectionHead
          eyebrow="Business Orders"
          title="Buying for a Business?"
          intro="Larger volumes are quoted separately. Tell us the products and quantities you need."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col rounded-lg border border-border bg-card p-7 shadow-card">
            <h3 className="font-display text-xl font-bold text-foreground">{tx("Bulk Supply")}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx("Regular or larger-volume supply for organisations that clean every day.")}
            </p>
            <CheckList className="mt-5 flex-1" columns={2} items={bulkTargets} />
            <Link
              to="/quote"
              className="mt-7 inline-flex h-12 w-fit items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
            >
              {tx("Request Bulk Quote")}
            </Link>
          </div>
          <div className="flex flex-col rounded-lg border border-border bg-secondary p-7">
            <h3 className="font-display text-xl font-bold text-foreground">
              {tx("Reseller Supply")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx(
                "For shops and businesses that want to stock MOH SHINE cleaning products. To get a useful answer quickly, share:",
              )}
            </p>
            <CheckList
              className="mt-5 flex-1"
              items={[
                "The products you want to sell",
                "The quantities you expect to order",
                "Your shop or business location",
              ]}
            />
            <a
              href={whatsappLink(
                "Hello MOH SHINE, I would like to resell your cleaning products. Products: ____. Quantities: ____. Location: ____.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {tx("Ask About Reselling")}
            </a>
          </div>
        </div>
      </Section>

      <RelatedServices
        items={[
          {
            title: "Commercial Cleaning",
            text: "Scheduled cleaning for offices, shops and other commercial premises.",
            to: "/cleaning/commercial",
          },
          {
            title: "Industrial Cleaning",
            text: "Heavy-duty cleaning for factories, warehouses and production facilities.",
            to: "/cleaning/industrial",
          },
          {
            title: "Fumigation",
            text: "Pest inspection and treatment for homes and businesses.",
            to: "/fumigation",
          },
        ]}
      />

      <CTABand
        title="Request a Quote"
        text="Tell us the products and quantities you need and we will respond with the next step."
      />
      <BasketBar />
    </>
  );
}
