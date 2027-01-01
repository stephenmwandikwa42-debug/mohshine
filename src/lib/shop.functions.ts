import { createServerFn } from "@tanstack/react-start";

import { publicClient } from "@/integrations/supabase/public-client";
import { newReference } from "@/lib/enquiries";
import { normalizeBookingInput, type BookingInput } from "@/lib/booking-validation";

export type { BookingInput } from "@/lib/booking-validation";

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
  image_url: string | null;
  areas: string[];
};

const PRODUCT_COLUMNS =
  "id, slug, name, summary, description, uses, pack_size, price_kes, price_confirmed, image_key, image_url, areas";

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

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((data: BookingInput) => normalizeBookingInput(data))
  .handler(async ({ data }) => {
    // Visitors may add a booking but not read any, so the reference is made here.
    const reference = newReference("BK");
    const { error } = await publicClient()
      .from("bookings")
      .insert({ ...data, reference });
    if (error) throw new Error(error.message);
    return { reference };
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
    const items = (data.items ?? []).map(({ slug, quantity }) => ({
      slug: String(slug),
      quantity: Math.min(Math.max(Math.round(Number(quantity)) || 1, 1), 999),
    }));
    // The database checks the details and works out the total from its own prices.
    const { data: rows, error } = await publicClient().rpc("place_order", {
      p_name: String(data.name ?? ""),
      p_phone: String(data.phone ?? ""),
      p_email: String(data.email ?? ""),
      p_location: String(data.location ?? ""),
      p_notes: String(data.notes ?? ""),
      p_items: items,
    });
    if (error || !rows[0]) throw new Error(error?.message ?? "The order was not saved.");
    return { reference: rows[0].reference, total: Number(rows[0].total_kes) };
  });

/** Needs both the reference and the phone number it was sent with. */
export const trackEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: { reference: string; phone: string }) => ({
    reference: String(data.reference ?? "").slice(0, 20),
    phone: String(data.phone ?? "").slice(0, 40),
  }))
  .handler(async ({ data }) => {
    const { data: rows, error } = await publicClient().rpc("track_enquiry", {
      p_reference: data.reference,
      p_phone: data.phone,
    });
    if (error) throw new Error(error.message);
    return rows[0] ?? null;
  });
