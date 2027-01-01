import { z } from "zod";

import { site as defaults } from "@/lib/site";

export type ImageOverride = { url: string; alt?: string | undefined };

const settingsSchema = z.object({
  phone: z.string(),
  whatsapp: z.string(),
  email: z.string(),
  address: z.string(),
  hours: z.array(z.object({ day: z.string(), time: z.string() })),
});
export type SiteSettings = z.infer<typeof settingsSchema>;

const short = z.string().max(200);
const reviewSchema = z.object({ name: short, area: short, service: short, text: z.string() });
const jobSchema = z.object({
  title: short,
  area: short,
  note: z.string(),
  before: z.string().url(),
  after: z.string().url(),
});
const areaSchema = z.object({ name: short, text: z.string() });
const businessSchema = z.object({
  googleReviewUrl: z.string(),
  referralOffer: z.string(),
  mpesaType: z.enum(["Till", "Paybill"]),
  mpesaNumber: z.string(),
});

export type Review = z.infer<typeof reviewSchema>;
export type Job = z.infer<typeof jobSchema>;
export type Area = z.infer<typeof areaSchema>;
export type Business = z.infer<typeof businessSchema>;

/** Real details only the owner can give. Empty ones are never shown to visitors. */
export type Extras = {
  reviews: Review[];
  jobs: Job[];
  areas: Area[];
  /** Starting prices in KES, by the keys in price-list.ts. */
  prices: Record<string, number>;
  business: Business;
};

export const emptyExtras: Extras = {
  reviews: [],
  jobs: [],
  areas: [],
  prices: {},
  business: { googleReviewUrl: "", referralOffer: "", mpesaType: "Till", mpesaNumber: "" },
};

const extrasSchemas: { [K in keyof Extras]: z.ZodType<Extras[K]> } = {
  reviews: z.array(reviewSchema),
  jobs: z.array(jobSchema),
  areas: z.array(areaSchema),
  prices: z.record(z.string(), z.number().positive()),
  business: businessSchema,
};

const isExtra = (key: string): key is keyof Extras => Object.hasOwn(extrasSchemas, key);

export const areaSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Everything edited in the admin area. Keys are the original text, or the original photo's file name. */
export type SiteContent = {
  texts: Record<string, string>;
  images: Record<string, ImageOverride>;
  settings: SiteSettings | null;
  extras: Extras;
};

export const emptyContent: SiteContent = {
  texts: {},
  images: {},
  settings: null,
  extras: emptyExtras,
};

const imageSchema = z.object({ url: z.string().url(), alt: z.string().optional() });

/** Rows that do not look right are skipped, so one bad entry cannot break the site. */
export function readContent(rows: { kind: string; key: string; value: unknown }[]): SiteContent {
  const content: SiteContent = {
    texts: {},
    images: {},
    settings: null,
    extras: { ...emptyExtras },
  };
  for (const row of rows) {
    if (row.kind === "text" && typeof row.value === "string" && row.value.trim()) {
      content.texts[row.key] = row.value;
    } else if (row.kind === "image") {
      const parsed = imageSchema.safeParse(row.value);
      if (parsed.success) content.images[row.key] = parsed.data;
    } else if (row.kind === "settings" && row.key === "contact") {
      const parsed = settingsSchema.safeParse(row.value);
      if (parsed.success) content.settings = parsed.data;
    } else if (row.kind === "settings" && isExtra(row.key)) {
      const parsed = extrasSchemas[row.key].safeParse(row.value);
      if (parsed.success) Object.assign(content.extras, { [row.key]: parsed.data });
    }
  }
  return content;
}

export const defaultSettings: SiteSettings = {
  phone: defaults.phoneDisplay,
  whatsapp: defaults.phoneDisplay,
  email: "",
  address: "",
  hours: defaults.hours.map((entry) => ({ ...entry })),
};

/** 0712 691 163, 712691163 and +254 712 691163 all become 254712691163. */
export function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  return digits;
}

export function buildSite(settings: SiteSettings | null) {
  const current = settings ?? defaultSettings;
  const phone = current.phone || defaults.phoneDisplay;
  const whatsappNumber = phoneDigits(current.whatsapp || phone);
  return {
    ...defaults,
    phoneDisplay: phone,
    phoneHref: `tel:+${phoneDigits(phone)}`,
    whatsappNumber,
    whatsappDisplay: current.whatsapp || phone,
    whatsappHref: `https://wa.me/${whatsappNumber}`,
    emailDisplay: current.email || defaults.emailDisplay,
    emailHref: current.email ? `mailto:${current.email}` : "",
    addressDisplay: current.address || defaults.addressDisplay,
    hours: current.hours,
  };
}
