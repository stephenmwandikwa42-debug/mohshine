import { MessageCircle, Phone, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { formatKes } from "@/lib/cart";
import { statuses } from "@/lib/enquiries";
import { phoneDigits } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { errorText } from "./data";

type Table = "bookings" | "orders" | "service_requests";

type Enquiry = {
  table: Table;
  id: string;
  kind: string;
  reference: string;
  title: string;
  name: string;
  phone: string;
  email: string;
  status: string;
  created: string;
  lines: [string, string][];
  paid?: boolean;
};

const when = (value: string, time = false) =>
  new Date(value).toLocaleString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    ...(time ? { hour: "numeric", minute: "2-digit" } : {}),
    timeZone: "Africa/Nairobi",
  });

const filled = (lines: [string, string | null | undefined][]) =>
  lines.filter((line): line is [string, string] => Boolean(line[1]));

async function load(): Promise<Enquiry[]> {
  const latest = { ascending: false };
  const [bookings, orders, requests] = await Promise.all([
    supabase.from("bookings").select("*").order("created_at", latest).limit(200),
    supabase.from("orders").select("*, order_items(*)").order("created_at", latest).limit(200),
    supabase.from("service_requests").select("*").order("created_at", latest).limit(200),
  ]);
  const error = bookings.error ?? orders.error ?? requests.error;
  if (error) throw new Error(error.message);
  return [
    ...(bookings.data ?? []).map((row) => ({
      table: "bookings" as const,
      id: row.id,
      kind: "Booking",
      reference: row.reference,
      title: row.service,
      name: row.customer_name,
      phone: row.customer_phone,
      email: row.customer_email,
      status: row.status,
      created: row.created_at,
      lines: filled([
        ["Wanted", `${when(row.booking_date)}, ${row.time_slot.toLowerCase()}`],
        ["Where", row.location],
        ["Property", row.property_type],
        ["Details", row.notes],
      ]),
    })),
    ...(orders.data ?? []).map((row) => ({
      table: "orders" as const,
      id: row.id,
      kind: "Order",
      reference: row.reference,
      title: `Products, ${formatKes(Number(row.total_kes))}`,
      name: row.customer_name,
      phone: row.customer_phone,
      email: row.customer_email,
      status: row.status,
      created: row.created_at,
      paid: row.payment_status === "paid",
      lines: filled([
        [
          "Items",
          row.order_items
            .map((item) => `${item.quantity} × ${item.product_name} (${item.pack_size ?? ""})`)
            .join("\n"),
        ],
        ["Deliver to", row.delivery_location],
        ["Notes", row.notes],
      ]),
    })),
    ...(requests.data ?? []).map((row) => ({
      table: "service_requests" as const,
      id: row.id,
      kind: "Request",
      reference: row.reference,
      title: row.service_title,
      name: row.name,
      phone: row.phone,
      email: row.email ?? "",
      status: row.status,
      created: row.created_at,
      lines: filled([
        ["Wanted", row.preferred_date ? when(row.preferred_date) : null],
        ["Where", row.location],
        ["Reply by", row.contact_method],
        ["Details", row.details],
      ]),
    })),
  ].sort((a, b) => b.created.localeCompare(a.created));
}

const finished = (item: Enquiry) => item.status === "done" || item.status === "cancelled";

const filters = [
  { label: "To do", keep: (item: Enquiry) => !finished(item) },
  { label: "Finished", keep: finished },
  { label: "All", keep: () => true },
];

export function EnquiriesEditor() {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState(0);

  const refresh = useCallback(
    () =>
      load().then(
        (next) => {
          setItems(next);
          setFailed(false);
        },
        () => setFailed(true),
      ),
    [],
  );

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 60_000);
    return () => clearInterval(timer);
  }, [refresh]);

  async function change(item: Enquiry, values: { status?: string; payment_status?: string }) {
    try {
      const query =
        item.table === "orders"
          ? supabase.from("orders").update(values).eq("id", item.id).select("id")
          : supabase
              .from(item.table)
              .update({ status: values.status ?? item.status })
              .eq("id", item.id)
              .select("id");
      const { data, error } = await query;
      if (error) throw new Error(`Not saved: ${error.message}`);
      if (!data.length) throw new Error("Not saved. Sign in again and retry.");
      setItems(
        (current) =>
          current?.map((other) =>
            other.id === item.id
              ? {
                  ...other,
                  status: values.status ?? other.status,
                  ...(values.payment_status ? { paid: values.payment_status === "paid" } : {}),
                }
              : other,
          ) ?? null,
      );
      toast.success("Saved.");
    } catch (error) {
      toast.error(errorText(error));
    }
  }

  if (!items) {
    return (
      <p className="p-10 text-muted-foreground">
        {failed
          ? "Enquiries could not be loaded. Check your internet and refresh the page."
          : "Loading enquiries…"}
      </p>
    );
  }

  const shown = items.filter(filters[filter]!.keep);
  const fresh = items.filter((item) => item.status === "new").length;

  return (
    <div className="flex-1 overflow-y-auto bg-secondary p-4 sm:p-6 lg:p-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold">Enquiries</h2>
            <p className="mt-1 text-muted-foreground">
              {fresh === 0 ? "Nothing new." : `${fresh} new.`} Customers see the progress you set
              here when they track their booking.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 shrink-0"
            aria-label="Refresh"
            onClick={() => void refresh()}
          >
            <RefreshCw />
          </Button>
        </div>
        {failed ? (
          <p role="alert" className="mt-4 font-semibold text-destructive">
            The list could not be refreshed. What you see may be out of date.
          </p>
        ) : null}
        <div className="mt-5 flex gap-2" role="group" aria-label="Show">
          {filters.map(({ label, keep }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === index}
              onClick={() => setFilter(index)}
              className={cn(
                "min-h-11 rounded-full border px-5 text-sm font-bold",
                filter === index
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card hover:border-primary",
              )}
            >
              {label} ({items.filter(keep).length})
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="mt-8 rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
            {items.length === 0
              ? "No enquiries yet. Bookings, orders and quote requests from the website will appear here."
              : "Nothing in this list."}
          </p>
        ) : null}

        <ul className="mt-5 space-y-4">
          {shown.map((item) => (
            <li
              key={item.id}
              className={cn(
                "rounded-lg border border-border bg-card p-5 shadow-card",
                item.status === "new" && "border-l-4 border-l-brand-red",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.kind} {item.reference}, {when(item.created, true)}
                  </p>
                </div>
                <select
                  aria-label={`Progress of ${item.reference}`}
                  value={item.status}
                  onChange={(event) => void change(item, { status: event.target.value })}
                  className="h-11 rounded-md border border-input bg-background px-3 text-base font-semibold"
                >
                  {statuses.map((status) => (
                    <option key={status.id} value={status.id}>
                      {status.admin}
                    </option>
                  ))}
                </select>
              </div>
              <dl className="mt-4 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[6rem_1fr]">
                <dt className="font-semibold">Customer</dt>
                <dd className="break-words">
                  {item.name}, {item.phone}
                  {item.email ? `, ${item.email}` : ""}
                </dd>
                {item.lines.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="whitespace-pre-line break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild className="h-11">
                  <a href={`tel:+${phoneDigits(item.phone)}`}>
                    <Phone /> Call
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <a
                    href={`https://wa.me/${phoneDigits(item.phone)}?text=${encodeURIComponent(
                      `Hello ${item.name}, this is MOH SHINE about your ${item.kind.toLowerCase()} ${item.reference}.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle /> WhatsApp
                  </a>
                </Button>
                {item.paid !== undefined ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11"
                    aria-pressed={item.paid}
                    onClick={() =>
                      void change(item, { payment_status: item.paid ? "pending" : "paid" })
                    }
                  >
                    {item.paid ? "Paid ✓" : "Mark as paid"}
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
