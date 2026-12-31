import { createFileRoute, Link } from "@tanstack/react-router";

import { CTABand, PageHero, RelatedServices, Section, SectionHead } from "@/components/site/ui";
import { formatKes } from "@/lib/cart";
import { heroImages, productImageByKey } from "@/lib/images";
import { listProducts } from "@/lib/shop.functions";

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
  "Retailers",
];

function Page() {
  const products = Route.useLoaderData();

  return (
    <>
      <PageHero
        image={heroImages.products.src}
        imageAlt={heroImages.products.alt}
        eyebrow="Products"
        title="Products"
        intro="Cleaning detergents and hygiene products manufactured and supplied for homes, businesses, institutions and professional cleaning operations."
      />

      <Section>
        <SectionHead
          eyebrow="Shop"
          title="Our Products"
          intro="Browse the range, open a product to read what it is used for, and order online for M-Pesa payment."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const image = productImageByKey[product.image_key] ?? productImageByKey["hygiene"]!;
            return (
              <div
                key={product.slug}
                className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={900}
                  height={700}
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-foreground">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.summary}
                  </p>
                  <p className="mt-4 font-display text-xl font-extrabold text-primary">
                    {formatKes(Number(product.price_kes))}
                    <span className="ml-1.5 text-xs font-semibold text-muted-foreground">
                      / {product.pack_size}
                    </span>
                  </p>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-brand-red px-5 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
                  >
                    View &amp; Buy
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHead
          eyebrow="Bulk Supply"
          title="Bulk Supply"
          intro="MOH SHINE can supply cleaning products to businesses and organizations that require regular or larger-volume cleaning products."
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {bulkTargets.map((target) => (
              <li key={target} className="text-sm leading-relaxed text-foreground">
                • {target}
              </li>
            ))}
          </ul>
          <Link
            to="/quote"
            className="inline-flex h-12 w-fit items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
          >
            Request Bulk Quote
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Resellers"
          title="Reseller Supply"
          intro="For retailers or businesses interested in purchasing MOH SHINE cleaning products for resale."
        />
        <div className="mt-6">
          <Link
            to="/quote"
            className="inline-flex h-12 items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
          >
            Ask About Reseller Supply
          </Link>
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
    </>
  );
}
