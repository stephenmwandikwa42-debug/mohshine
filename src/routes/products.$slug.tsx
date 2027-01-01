import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CTABand, RelatedServices, Section, SectionHead } from "@/components/site/ui";
import { formatKes, useCart } from "@/lib/cart";
import { productPicture } from "@/lib/images";
import { getProduct, listProducts } from "@/lib/shop.functions";
import { Img, useText } from "@/lib/content";
import { absoluteUrl, businessId, seo } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => {
    const [product, all] = await Promise.all([
      getProduct({ data: { slug: params.slug } }),
      listProducts(),
    ]);
    if (!product) throw notFound();
    return { product, related: all.filter((item) => item.slug !== product.slug).slice(0, 3) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found | MOH SHINE" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const path = `/products/${product.slug}`;
    return seo({
      path,
      title: `${product.name} (${product.pack_size}) in Nairobi | MOH SHINE`,
      description: `${product.summary} ${product.pack_size} from MOH SHINE in Nairobi. Order online or on WhatsApp.`,
      crumbs: [
        { name: "Products", path: "/products" },
        { name: product.name, path },
      ],
      // Google shows this price to shoppers, so only a confirmed price is sent.
      data: product.price_confirmed
        ? [
            {
              "@type": "Product",
              name: product.name,
              description: product.description || product.summary,
              image: product.image_url || absoluteUrl(productPicture(product).src),
              brand: { "@type": "Brand", name: "MOH SHINE" },
              offers: {
                "@type": "Offer",
                url: absoluteUrl(path),
                price: Number(product.price_kes),
                priceCurrency: "KES",
                seller: { "@id": businessId },
              },
            },
          ]
        : [],
    });
  },
  component: Page,
  notFoundComponent: ProductNotFound,
});

function ProductNotFound() {
  const tx = useText();
  return (
    <Section>
      <SectionHead
        eyebrow="Products"
        title="This product is not available"
        intro="The product you are looking for may have been renamed or withdrawn."
      />
      <Link to="/products" className="mt-6 tap inline-flex text-sm font-bold text-primary">
        {tx("Back to all products")}
      </Link>
    </Section>
  );
}

function Page() {
  const tx = useText();
  const { product, related } = Route.useLoaderData();
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const picture = productPicture(product);

  function addToCart() {
    cart.add(
      {
        slug: product.slug,
        name: product.name,
        packSize: product.pack_size,
        price: Number(product.price_kes),
      },
      quantity,
    );
    toast.success(`${product.name} added to your basket.`);
  }

  return (
    <>
      <Section>
        <nav aria-label={tx("Breadcrumb")} className="text-sm text-muted-foreground">
          <Link to="/products" className="tap font-semibold text-primary">
            {tx("Products")}
          </Link>{" "}
          / <span>{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <Img
            src={picture.src}
            alt={picture.alt}
            width={900}
            height={700}
            className="w-full rounded-lg border border-border object-cover shadow-card"
          />

          <div>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {product.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-primary">
                {formatKes(Number(product.price_kes))}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                {tx("per")} {product.pack_size}
              </span>
            </div>
            {!product.price_confirmed ? (
              <p className="mt-2 text-xs text-muted-foreground">
                {tx("Indicative price. It is confirmed with you before delivery.")}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center rounded-md border border-input">
                <button
                  type="button"
                  aria-label={tx("Reduce quantity")}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="h-full w-11 text-lg font-bold text-foreground"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  aria-label={tx("Increase quantity")}
                  onClick={() => setQuantity((value) => Math.min(999, value + 1))}
                  className="h-full w-11 text-lg font-bold text-foreground"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={addToCart}
                className="inline-flex h-12 items-center rounded-md bg-brand-red px-7 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
              >
                {tx("Add to basket")}
              </button>
              <Link
                to="/checkout"
                className="inline-flex h-12 items-center rounded-md border border-border px-6 text-sm font-semibold text-foreground"
              >
                {tx("View basket")}
              </Link>
            </div>

            <div className="mt-9 rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-bold text-foreground">
                {tx("Description")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-secondary p-6">
              <h2 className="font-display text-lg font-bold text-foreground">
                {tx("What it is used for")}
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {product.uses.map((use) => (
                  <li key={use} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-bold text-foreground">
                {tx("Bulk supply")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tx(
                  "Larger volumes for businesses, institutions and resellers are arranged separately.",
                )}
              </p>
              <Link to="/quote" className="mt-4 tap inline-flex text-sm font-bold text-primary">
                {tx("Request a bulk quote")}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 ? (
        <Section tone="muted">
          <SectionHead eyebrow="More Products" title="You May Also Need" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => {
              const image = productPicture(item);
              return (
                <div
                  key={item.slug}
                  className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card"
                >
                  <Img
                    src={image.src}
                    alt={image.alt}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-foreground">{item.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <Link
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      className="tap mt-2 text-sm font-bold text-primary lg:mt-4"
                    >
                      {tx("View product")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      ) : null}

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
        title="Need Help Choosing?"
        text="Tell us what you are cleaning and we will recommend the right product and pack size."
      />
    </>
  );
}
