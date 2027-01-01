import { Link } from "@tanstack/react-router";
import { Check, MessageCircle, Search, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

import { formatKes, lastOrder, useCart } from "@/lib/cart";
import { productPicture } from "@/lib/images";
import { productAreas } from "@/lib/product-areas";
import type { ProductRow } from "@/lib/shop.functions";

import { cn } from "@/lib/utils";
import { Img, useSite, useText } from "@/lib/content";

type Sort = "range" | "low" | "high";

function matches(product: ProductRow, query: string) {
  const text = [product.name, product.summary, product.description, ...product.uses]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function ProductCard({ product }: { product: ProductRow }) {
  const tx = useText();
  const cart = useCart();
  const picture = productPicture(product);
  const price = Number(product.price_kes);
  const inBasket = cart.lines.find((line) => line.slug === product.slug)?.quantity ?? 0;

  return (
    <li className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block"
      >
        <span className="block h-52 overflow-hidden">
          <Img
            src={picture.src}
            alt=""
            width={900}
            height={700}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </span>
        <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-primary-dark">
          {product.pack_size}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-foreground">
          <Link to="/products/$slug" params={{ slug: product.slug }} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <ul className="mt-4 flex-1 space-y-1.5">
          {product.uses.slice(0, 3).map((use) => (
            <li key={use} className="flex items-start gap-2 text-sm text-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {use}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-border pt-5">
          <p className="font-display text-xl font-extrabold text-primary">{formatKes(price)}</p>
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            aria-label={`Details for ${product.name}`}
            className="tap text-sm font-bold text-primary hover:text-primary-dark"
          >
            {tx("View details")}
          </Link>
        </div>
        {inBasket > 0 ? (
          <div className="mt-4 flex h-11 items-center justify-between rounded-md border border-primary bg-accent">
            <button
              type="button"
              aria-label={`Remove one ${product.name}`}
              onClick={() => cart.setQuantity(product.slug, inBasket - 1)}
              className="h-full w-12 text-lg font-bold text-primary-dark"
            >
              −
            </button>
            <span className="text-sm font-bold text-primary-dark" aria-live="polite">
              {inBasket} {tx("in basket")}
            </span>
            <button
              type="button"
              aria-label={`Add one more ${product.name}`}
              onClick={() => cart.setQuantity(product.slug, inBasket + 1)}
              className="h-full w-12 text-lg font-bold text-primary-dark"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label={`Add ${product.name} to basket`}
            onClick={() =>
              cart.add({
                slug: product.slug,
                name: product.name,
                packSize: product.pack_size,
                price,
              })
            }
            className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand-red px-5 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90"
          >
            <ShoppingCart className="size-4" aria-hidden="true" /> {tx("Add to basket")}
          </button>
        )}
      </div>
    </li>
  );
}

/** For someone who ordered before on this phone. Uses today's prices. */
export function OrderAgain({ products }: { products: ProductRow[] }) {
  const tx = useText();
  const cart = useCart();
  const [lines, setLines] = useState<{ product: ProductRow; quantity: number }[]>([]);

  useEffect(() => {
    setLines(
      lastOrder().flatMap(({ slug, quantity }) => {
        const product = products.find((item) => item.slug === slug);
        return product ? [{ product, quantity }] : [];
      }),
    );
  }, [products]);

  if (!lines.length || cart.count > 0) return null;
  return (
    <div className="mb-10 flex flex-col gap-5 rounded-lg border border-border border-l-4 border-l-primary bg-secondary p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <h2 className="font-display text-lg font-bold">{tx("Order the same again?")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {lines.map(({ product, quantity }) => `${quantity} × ${product.name}`).join(", ")}
        </p>
      </div>
      <button
        type="button"
        onClick={() =>
          lines.forEach(({ product, quantity }) =>
            cart.add(
              {
                slug: product.slug,
                name: product.name,
                packSize: product.pack_size,
                price: Number(product.price_kes),
              },
              quantity,
            ),
          )
        }
        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/90"
      >
        <ShoppingCart className="size-4" aria-hidden="true" /> {tx("Add all to basket")}
      </button>
    </div>
  );
}

export function ProductShop({ products }: { products: ProductRow[] }) {
  const tx = useText();
  const { whatsappLink } = useSite();
  const [area, setArea] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("range");

  const shown = products
    .filter((product) => !area || product.areas.includes(area))
    .filter((product) => !query.trim() || matches(product, query.trim()));
  if (sort !== "range") {
    shown.sort((a, b) => (Number(a.price_kes) - Number(b.price_kes)) * (sort === "low" ? 1 : -1));
  }

  // Only offer filters that lead somewhere.
  const areas = productAreas.filter((label) => products.some((p) => p.areas.includes(label)));

  const pill = (on: boolean) =>
    cn(
      "min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 py-2 text-sm font-bold transition-colors",
      on
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-foreground hover:border-primary",
    );

  return (
    <div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={tx("Search products")}
            placeholder={tx("Search by product or job")}
            className="h-12 w-full rounded-md border border-input bg-background pl-11 pr-3.5 text-base text-foreground outline-none transition-colors focus:border-primary lg:text-sm"
          />
        </div>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as Sort)}
          aria-label={tx("Sort products")}
          className="h-12 rounded-md border border-input bg-background px-3.5 text-base font-semibold text-foreground outline-none focus:border-primary lg:text-sm"
        >
          <option value="range">{tx("Our range")}</option>
          <option value="low">{tx("Price: low to high")}</option>
          <option value="high">{tx("Price: high to low")}</option>
        </select>
      </div>

      <div
        className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label={tx("Filter by where you use it")}
      >
        <button
          type="button"
          aria-pressed={area === null}
          onClick={() => setArea(null)}
          className={pill(area === null)}
        >
          {tx("All products")}
        </button>
        {areas.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={area === label}
            onClick={() => setArea(label)}
            className={pill(area === label)}
          >
            {tx(label)}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {shown.length} {shown.length === 1 ? tx("product") : tx("products")}
        {products.some((product) => !product.price_confirmed)
          ? tx(". Prices are indicative and confirmed with you before delivery.")
          : ""}
      </p>

      {shown.length > 0 ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-lg border border-border bg-secondary p-8 text-center">
          <p className="font-display text-lg font-bold text-foreground">
            {tx("No product matches that")}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {tx(
              "Try another word, or tell us what you are cleaning and we will suggest a product.",
            )}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setArea(null);
              }}
              className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              {tx("Show all products")}
            </button>
            <a
              href={whatsappLink("Hello MOH SHINE, which cleaning product should I use for ____?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-semibold"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {tx("Ask on WhatsApp")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/** Stays in view while shopping, once something is in the basket. */
export function BasketBar() {
  const tx = useText();
  const { whatsappLink } = useSite();
  const { lines, count, total } = useCart();
  if (count === 0) return null;

  const order = lines
    .map((line) => `${line.quantity} x ${line.name} (${line.packSize})`)
    .join("\n");
  const message = `Hello MOH SHINE, I would like to order:\n${order}\nTotal shown on the website: ${formatKes(total)}\nMy delivery location is ____.`;

  return (
    <div className="sticky bottom-0 z-30 border-t border-border bg-background shadow-lift">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <p className="text-sm font-semibold text-foreground" aria-live="polite">
          {count} {count === 1 ? tx("item") : tx("items")}
          <span className="ml-2 font-display text-lg font-extrabold text-primary">
            {formatKes(total)}
          </span>
        </p>
        <div className="flex gap-2 max-sm:w-full">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-border px-4 sm:flex-none text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">{tx("Order on")} </span>
              {tx("WhatsApp")}
            </span>
          </a>
          <Link
            to="/checkout"
            className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-brand-red px-5 sm:flex-none text-sm font-bold text-brand-red-foreground hover:bg-brand-red/90"
          >
            {tx("Checkout")}
          </Link>
        </div>
      </div>
    </div>
  );
}
