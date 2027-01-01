import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { formatKes, rememberOrder, useCart } from "@/lib/cart";
import { heroImages } from "@/lib/images";
import { createOrder } from "@/lib/shop.functions";

import { useExtras, useSite, useText } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/checkout")({
  head: () =>
    seo({
      path: "/checkout",
      title: "Checkout | MOH SHINE Cleaning Products",
      description:
        "Review your cleaning product order, enter your delivery details and place the order for M-Pesa payment.",
      noindex: true,
    }),
  component: Page,
});

const labelClass = "text-sm font-semibold text-foreground";
const fieldClass =
  "mt-2 h-12 w-full rounded-md border border-input bg-background px-3.5 text-base text-foreground outline-none lg:text-sm transition-colors focus:border-primary";

function Page() {
  const tx = useText();
  const { site } = useSite();
  const cart = useCart();
  const { mpesaNumber, mpesaType } = useExtras().business;
  const submit = useServerFn(createOrder);
  const [pending, setPending] = useState(false);
  const [placed, setPlaced] = useState<{ reference: string; total: number } | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    try {
      const result = await submit({
        data: {
          name: String(data.get("name") ?? ""),
          phone: String(data.get("phone") ?? ""),
          email: String(data.get("email") ?? ""),
          location: String(data.get("location") ?? ""),
          notes: String(data.get("notes") ?? ""),
          items: cart.lines.map((line) => ({ slug: line.slug, quantity: line.quantity })),
        },
      });
      setPlaced(result);
      rememberOrder(cart.lines);
      cart.clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error(error);
      toast.error(tx("Your order was not sent. Please call or WhatsApp us instead."));
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <PageHero
        form
        image={heroImages.products.src}
        imageAlt={heroImages.products.alt}
        eyebrow="Checkout"
        title="Your Order"
        intro="Review the products in your basket, add your delivery details and place the order. Payment is completed by M-Pesa."
      />

      <Section>
        {placed ? (
          <div className="mx-auto max-w-2xl rounded-lg border border-primary/30 bg-secondary p-8 text-center shadow-card">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {tx("Order placed")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx("Your order reference is")}{" "}
              <span className="font-bold text-primary">{placed.reference}</span>{" "}
              {tx("for a total of")} <span className="font-bold">{formatKes(placed.total)}</span>.
            </p>
            {mpesaNumber ? (
              <dl className="mx-auto mt-6 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-md border border-border bg-card p-5 text-left">
                <dt className="text-muted-foreground">
                  {tx("M-Pesa")} {mpesaType}
                </dt>
                <dd className="text-right font-bold">{mpesaNumber}</dd>
                {mpesaType === "Paybill" ? (
                  <>
                    <dt className="text-muted-foreground">{tx("Account")}</dt>
                    <dd className="text-right font-bold">{placed.reference}</dd>
                  </>
                ) : null}
                <dt className="text-muted-foreground">{tx("Amount")}</dt>
                <dd className="text-right font-bold">{formatKes(placed.total)}</dd>
              </dl>
            ) : null}
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {mpesaNumber
                ? tx(
                    "You can pay now with M-Pesa using these details, or wait for our call. We call you to confirm the order and delivery. The order is dispatched once payment is received.",
                  )
                : tx(
                    "Payment is by M-Pesa. Our team will call you on the number you provided to confirm the order and send the M-Pesa payment request. The order is dispatched once payment is received.",
                  )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground"
              >
                {tx("Call")} {site.phoneDisplay}
              </a>
              <Link
                to="/track"
                search={{ ref: placed.reference }}
                className="inline-flex h-11 items-center rounded-md border border-primary px-5 text-sm font-bold text-primary"
              >
                {tx("Track this order")}
              </Link>
              <Link
                to="/products"
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-semibold text-foreground"
              >
                {tx("Continue shopping")}
              </Link>
            </div>
          </div>
        ) : cart.lines.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-lg border border-border bg-card p-8 text-center shadow-card">
            <h2 className="font-display text-xl font-bold text-foreground">
              {tx("Your basket is empty")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx("Browse the cleaning detergents and hygiene products and add what you need.")}
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex h-11 items-center rounded-md bg-brand-red px-6 text-sm font-bold uppercase tracking-wide text-brand-red-foreground"
            >
              {tx("Shop products")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-bold text-foreground">
                {tx("Your basket")}
              </h2>
              <ul className="mt-6 divide-y divide-border">
                {cart.lines.map((line) => (
                  <li key={line.slug} className="flex items-start gap-4 py-4">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{line.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {line.packSize} · {formatKes(line.price)} {tx("each")}
                      </p>
                      <div className="mt-3 flex h-11 w-fit items-center rounded-md lg:h-9 border border-input">
                        <button
                          type="button"
                          aria-label={`Reduce ${line.name}`}
                          onClick={() => cart.setQuantity(line.slug, line.quantity - 1)}
                          className="h-full w-11 font-bold lg:w-9"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm font-bold">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${line.name}`}
                          onClick={() => cart.setQuantity(line.slug, line.quantity + 1)}
                          className="h-full w-11 font-bold lg:w-9"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">
                        {formatKes(line.price * line.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => cart.remove(line.slug)}
                        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-brand-red lg:min-h-0 lg:text-xs"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" /> {tx("Remove")}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                <span className="font-display text-lg font-bold text-foreground">
                  {tx("Total")}
                </span>
                <span className="font-display text-2xl font-extrabold text-primary">
                  {formatKes(cart.total)}
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {tx("Delivery is arranged and confirmed with you when we call about the order.")}
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8"
            >
              <SectionHead eyebrow="Delivery Details" title="Where Should We Deliver?" />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="name">
                    {tx("Full name")}
                  </label>
                  <input id="name" name="name" required className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    {tx("M-Pesa phone number")}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder={tx("07xx xxx xxx")}
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="email">
                    {tx("Email address")}
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="location">
                    {tx("Delivery location")}
                  </label>
                  <input
                    id="location"
                    name="location"
                    required
                    placeholder={tx("Building, street and area")}
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="notes">
                    {tx("Order notes")}
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    className="mt-2 w-full rounded-md border border-input bg-background p-3.5 text-base lg:text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div className="mt-6 rounded-md border border-border bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground">{tx("Payment by M-Pesa")}</p>
                <p className="mt-1.5">
                  {tx(
                    "Place the order now and our team calls you to confirm it and send the M-Pesa payment request. Nothing is charged until you approve that request.",
                  )}
                </p>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="mt-6 inline-flex h-12 items-center rounded-md bg-brand-red px-7 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90 disabled:opacity-60"
              >
                {pending ? tx("Placing order…") : `${tx("Place order")} · ${formatKes(cart.total)}`}
              </button>
            </form>
          </div>
        )}
      </Section>

      <CTABand
        title="Ordering in Bulk?"
        text="Larger volumes for businesses, institutions and resellers are quoted separately."
      />
    </>
  );
}
