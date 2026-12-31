export type BookingInput = {
  service: string;
  bookingDate: string;
  timeSlot: string;
  propertyType: string;
  location: string;
  notes: string;
  name: string;
  phone: string;
  email: string;
};

export type BookingInsert = {
  service: string;
  booking_date: string;
  time_slot: string;
  property_type: string | null;
  location: string;
  notes: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
};

const services = [
  "Domestic Cleaning",
  "Commercial Cleaning",
  "Industrial Cleaning",
  "Post-Construction Cleaning",
  "Specialist Cleaning",
  "Fumigation",
  "Cleaning Staff",
  "Movers",
  "Cleaning Products Delivery",
] as const;

const timeSlots = ["Morning", "Midday", "Afternoon", "Evening", "Flexible"] as const;

const propertyTypes = [
  "House",
  "Apartment",
  "Office",
  "Shop",
  "Factory",
  "Warehouse",
  "School",
  "Hotel or restaurant",
  "Construction site",
  "Other",
] as const;

function requireText(value: unknown, label: string, max = 500) {
  if (typeof value !== "string") throw new Error(`${label} is required.`);
  const trimmed = value.trim();
  if (!trimmed) throw new Error(`${label} is required.`);
  return trimmed.slice(0, max);
}

function requireChoice<T extends string>(value: unknown, choices: readonly T[], label: string): T {
  const normalized = requireText(value, label);
  if (!choices.includes(normalized as T))
    throw new Error(`Please choose a valid ${label.toLowerCase()}.`);
  return normalized as T;
}

function requireDate(value: unknown) {
  const normalized = requireText(value, "Preferred date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    throw new Error("Please choose a valid preferred date.");
  }
  const parsed = new Date(`${normalized}T00:00:00.000Z`);
  if (Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== normalized) {
    throw new Error("Please choose a valid preferred date.");
  }
  return normalized;
}

export function normalizeBookingInput(data: BookingInput): BookingInsert {
  if (!data || typeof data !== "object") throw new Error("Please complete the booking form.");

  const email = requireText(data.email, "Email address");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }

  const rawPropertyType =
    data.propertyType == null ? "" : requireText(data.propertyType, "Property type", 200);

  return {
    service: requireChoice(data.service, services, "service"),
    booking_date: requireDate(data.bookingDate),
    time_slot: requireChoice(data.timeSlot, timeSlots, "time slot"),
    property_type: rawPropertyType
      ? requireChoice(rawPropertyType, propertyTypes, "property type")
      : null,
    location: requireText(data.location, "Location"),
    notes: typeof data.notes === "string" ? data.notes.trim().slice(0, 2000) || null : null,
    customer_name: requireText(data.name, "Name"),
    customer_phone: requireText(data.phone, "Phone number"),
    customer_email: email,
  };
}
