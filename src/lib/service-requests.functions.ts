import { createServerFn } from "@tanstack/react-start";

function requireText(value: string, label: string, max = 500) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) throw new Error(`${label} is required.`);
  return trimmed.slice(0, max);
}

export type ServiceRequestInput = {
  serviceSlug: string;
  serviceTitle: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  preferredDate: string;
  details: string;
  contactMethod: string;
};

export const createServiceRequest = createServerFn({ method: "POST" })
  .inputValidator((data: ServiceRequestInput) => data)
  .handler(async ({ data }) => {
    const contactMethod = (data.contactMethod ?? "").trim();
    if (!["phone", "whatsapp", "email"].includes(contactMethod)) {
      throw new Error("Please choose a preferred contact method.");
    }

    const email = (data.email ?? "").trim().slice(0, 255);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }

    const preferredDate = (data.preferredDate ?? "").trim();
    if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      throw new Error("Please enter a valid preferred date.");
    }

    const payload = {
      service_slug: requireText(data.serviceSlug, "Service", 120),
      service_title: requireText(data.serviceTitle, "Service", 200),
      name: requireText(data.name, "Name", 120),
      phone: requireText(data.phone, "Phone number", 40),
      email: email || null,
      location: requireText(data.location, "Location", 200),
      preferred_date: preferredDate || null,
      details: requireText(data.details, "Details", 2000),
      contact_method: contactMethod,
    };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("service_requests")
      .insert(payload)
      .select("reference")
      .single();
    if (error) throw new Error(error.message);
    return { reference: row.reference as string };
  });
