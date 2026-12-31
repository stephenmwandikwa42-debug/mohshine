import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { formatKes, useCart } from "@/lib/cart";
import { createOrder } from "@/lib/shop.functions";
import { site } from "@/lib/site";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | MOH SHINE Cleaning Products" },
      {
        name: "description",
        content:
          "Review your cleaning product order, enter your delivery details and place the order for M-Pesa payment.",
      },
      { property: "og:title", content: "Checkout | MOH SHINE Cleaning Products" },
      {
        property: "og:description",
        content:
          "Review your cleaning product order, enter your delivery details and place the order for M-Pesa payment.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

const labelClass = "text-sm font-semibold text-foreground";
const fieldClass =
  "mt-2 h-12 w-full rounded-md border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary";

function Page() {
  const cart = useCart();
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
      cart.clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Your order could not be placed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <PageHero
        compact
        eyebrow="Checkout"
        title="Your Order"
        intro="Review the products in your basket, add your delivery details and place the order. Payment is completed by M-Pesa."
      />

      <Section>
        {placed ? (
          <div className="mx-auto max-w-2xl rounded-lg border border-primary/30 bg-secondary p-8 text-center shadow-card">
            <h2 className="font-display text-2xl font-semibold text-foreground">Order placed</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Your order reference is{" "}
              <span className="font-semibold text-primary">{placed.reference}</span> for a total of{" "}
              <span className="font-semibold">{formatKes(placed.total)}</span>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Payment is by M-Pesa. Our team will call you on the number you provided to confirm the
              order and send the M-Pesa payment request. The order is dispatched once payment is
              received.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Call {site.phoneDisplay}
              </a>
              <Link
                to="/products"
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-semibold text-foreground"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        ) : cart.lines.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-lg border border-border bg-card p-8 text-center shadow-card">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Your basket is empty
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Browse the cleaning detergents and hygiene products and add what you need.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex h-11 items-center rounded-md bg-brand-red px-6 text-sm font-semibold text-brand-red-foreground"
            >
              Shop products
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-semibold text-foreground">Your basket</h2>
              <ul className="mt-6 divide-y divide-border">
                {cart.lines.map((line) => (
                  <li key={line.slug} className="flex items-start gap-4 py-4">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{line.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {line.packSize} · {formatKes(line.price)} each
                      </p>
                      <div className="mt-3 flex h-9 w-fit items-center rounded-md border border-input">
                        <button
                          type="button"
                          aria-label={`Reduce ${line.name}`}
                          onClick={() => cart.setQuantity(line.slug, line.quantity - 1)}
                          className="h-full w-9 font-semibold"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm font-semibold">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${line.name}`}
                          onClick={() => cart.setQuantity(line.slug, line.quantity + 1)}
                          className="h-full w-9 font-semibold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {formatKes(line.price * line.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => cart.remove(line.slug)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-brand-red"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" /> Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                <span className="font-display text-lg font-semibold text-foreground">Total</span>
                <span className="font-display text-2xl font-semibold text-primary">
                  {formatKes(cart.total)}
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Delivery is arranged and confirmed with you when we call about the order.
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
                    Full name
                  </label>
                  <input id="name" name="name" required className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    M-Pesa phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="07xx xxx xxx"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="email">
                    Email address
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="location">
                    Delivery location
                  </label>
                  <input
                    id="location"
                    name="location"
                    required
                    placeholder="Building, street and area"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="notes">
                    Order notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    className="mt-2 w-full rounded-md border border-input bg-background p-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div className="mt-6 rounded-md border border-border bg-secondary p-4 text-base leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground">Payment by M-Pesa</p>
                <p className="mt-1.5">
                  Place the order now and our team calls you to confirm it and send the M-Pesa
                  payment request. Nothing is charged until you approve that request.
                </p>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="mt-6 inline-flex h-12 items-center rounded-md bg-brand-red px-7 text-sm font-semibold text-brand-red-foreground transition-colors hover:bg-brand-red/90 disabled:opacity-60"
              >
                {pending ? "Placing order…" : `Place order · ${formatKes(cart.total)}`}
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
