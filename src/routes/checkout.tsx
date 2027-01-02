import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CTABand, PageHero, Section, SectionHead } from "@/components/site/ui";
import { formatKes, rememberOrder, useCart, type CartLine } from "@/lib/cart";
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
        "Review your cleaning product order, enter your delivery details and send it to MOH SHINE on WhatsApp.",
      noindex: true,
    }),
  component: Page,
});

type OrderDetails = {
  name: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
  items: { slug: string; quantity: number }[];
};

/** The message MOH SHINE receives. It is always in English, whatever language the customer reads. */
function orderMessage(
  order: OrderDetails,
  lines: CartLine[],
  total: number,
  reference: string | null,
) {
  return [
    `*New order${reference ? ` ${reference}` : ""}*`,
    "",
    ...lines.map((line) => `${line.quantity} x ${line.name} (${line.packSize})`),
    `*Total: ${formatKes(total)}*`,
    "",
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Deliver to: ${order.location}`,
    ...(order.notes.trim() ? [`Notes: ${order.notes.trim()}`] : []),
  ].join("\n");
}

/** Opens WhatsApp beside the website, or in its place where the browser blocks new windows. */
function openWhatsApp(link: string) {
  const opened = window.open(link, "_blank");
  if (opened) opened.opener = null;
  else window.location.assign(link);
}

const labelClass = "text-sm font-semibold text-foreground";
const fieldClass =
  "mt-2 h-12 w-full rounded-md border border-input bg-background px-3.5 text-base text-foreground outline-none lg:text-sm transition-colors focus:border-primary";

function Page() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  const cart = useCart();
  const { mpesaNumber, mpesaType } = useExtras().business;
  const submit = useServerFn(createOrder);
  const [pending, setPending] = useState(false);
  const [placed, setPlaced] = useState<{
    reference: string;
    total: number;
    link: string;
  } | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const order: OrderDetails = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      location: String(data.get("location") ?? ""),
      notes: String(data.get("notes") ?? ""),
      items: cart.lines.map((line) => ({ slug: line.slug, quantity: line.quantity })),
    };
    setPending(true);
    try {
      const result = await submit({ data: order });
      const link = whatsappLink(orderMessage(order, cart.lines, result.total, result.reference));
      setPlaced({ ...result, link });
      rememberOrder(cart.lines);
      cart.clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
      openWhatsApp(link);
    } catch (error) {
      console.error(error);
      // Not saved on the website, but the order itself can still reach WhatsApp. The basket is kept.
      toast.warning(tx("Press send in WhatsApp so that we receive your order."));
      openWhatsApp(whatsappLink(orderMessage(order, cart.lines, cart.total, null)));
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
        intro="Review the products in your basket, add your delivery details and send the order on WhatsApp. You pay by M-Pesa once we confirm it."
      />

      <Section>
        {placed ? (
          <div className="mx-auto max-w-2xl rounded-lg border border-primary/30 bg-secondary p-8 text-center shadow-card">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {tx("One last step: press send in WhatsApp")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx("Your order reference is")}{" "}
              <span className="font-bold text-primary">{placed.reference}</span>{" "}
              {tx("for a total of")} <span className="font-bold">{formatKes(placed.total)}</span>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tx(
                "Your order is written in WhatsApp for you. If WhatsApp did not open, use this button.",
              )}
            </p>
            <a
              href={placed.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {tx("Send order on WhatsApp")}
            </a>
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
                    "You can pay now with M-Pesa using these details, or wait for our reply. We confirm the order and delivery with you first. The order is dispatched once payment is received.",
                  )
                : tx(
                    "Payment is by M-Pesa. We reply to confirm the order and delivery, and tell you how to pay. The order is dispatched once payment is received.",
                  )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-semibold text-foreground"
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
                {tx("Delivery is arranged and confirmed with you before we dispatch the order.")}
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
                    "The button below opens WhatsApp with your order already written. Press send there and we reply to confirm it and tell you how to pay. Nothing is charged on this website.",
                  )}
                </p>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 max-sm:w-full rounded-md bg-brand-red px-5 sm:px-7 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90 disabled:opacity-60"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {pending ? tx("Opening WhatsApp…") : tx("Send order on WhatsApp")}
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
