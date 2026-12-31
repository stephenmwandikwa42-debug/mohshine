import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { normalizeBookingInput, type BookingInput } from "@/lib/booking-validation";

export type { BookingInput } from "@/lib/booking-validation";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const url = process.env["SUPABASE_URL"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  uses: string[];
  pack_size: string;
  price_kes: number;
  price_confirmed: boolean;
  image_key: string;
};

const PRODUCT_COLUMNS =
  "id, slug, name, summary, description, uses, pack_size, price_kes, price_confirmed, image_key";

export const listProducts = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as ProductRow[];
});

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    const { data: row, error } = await publicClient()
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("slug", data.slug)
      .eq("is_active", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return (row ?? null) as ProductRow | null;
  });

function requireText(value: string, label: string) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) throw new Error(`${label} is required.`);
  return trimmed.slice(0, 500);
}

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((data: BookingInput) => normalizeBookingInput(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("bookings")
      .insert(data)
      .select("reference")
      .single();
    if (error) throw new Error(error.message);
    return { reference: row.reference as string };
  });

export type OrderInput = {
  name: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
  items: { slug: string; quantity: number }[];
};

export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((data: OrderInput) => data)
  .handler(async ({ data }) => {
    const items = (data.items ?? []).filter((item) => item.quantity > 0).slice(0, 50);
    if (items.length === 0) throw new Error("Your basket is empty.");

    const supabase = publicClient();
    const { data: products, error: productError } = await supabase
      .from("products")
      .select("id, slug, name, pack_size, price_kes")
      .in(
        "slug",
        items.map((item) => item.slug),
      )
      .eq("is_active", true);
    if (productError) throw new Error(productError.message);

    const rows = items.flatMap((item) => {
      const product = (products ?? []).find((candidate) => candidate.slug === item.slug);
      if (!product) return [];
      const quantity = Math.min(Math.max(Math.round(item.quantity), 1), 999);
      return [
        {
          product_id: product.id,
          product_name: product.name,
          pack_size: product.pack_size,
          unit_price_kes: Number(product.price_kes),
          quantity,
        },
      ];
    });
    if (rows.length === 0) throw new Error("None of the selected products are available.");

    const total = rows.reduce((sum, row) => sum + row.unit_price_kes * row.quantity, 0);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        customer_name: requireText(data.name, "Name"),
        customer_phone: requireText(data.phone, "Phone number"),
        customer_email: requireText(data.email, "Email address"),
        delivery_location: requireText(data.location, "Delivery location"),
        notes: (data.notes ?? "").trim().slice(0, 2000) || null,
        total_kes: total,
        payment_method: "mpesa",
        payment_status: "pending",
      })
      .select("id, reference")
      .single();
    if (orderError) throw new Error(orderError.message);

    const { error: itemsError } = await supabaseAdmin
      .from("order_items")
      .insert(rows.map((row) => ({ ...row, order_id: order.id })));
    if (itemsError) throw new Error(itemsError.message);

    return { reference: order.reference as string, total };
  });
