import { site } from "@/lib/site";
import { defaultSettings, phoneDigits, type SiteContent } from "@/lib/site-content";

/** Public address of the live site. Change VITE_SITE_URL in Vercel when a custom domain is added. */
export const SITE_URL = (import.meta.env["VITE_SITE_URL"] || "https://mohshine.vercel.app").replace(
  /\/+$/,
  "",
);

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

export const jsonLd = (data: Record<string, unknown>) => ({
  type: "application/ld+json",
  // "<" is escaped so that edited text can never close the script tag.
  children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
});

export const businessId = `${SITE_URL}/#business`;

type Crumb = { name: string; path: string };

/** Everything search engines and link previews need for one page. */
export function seo({
  path,
  title,
  description,
  crumbs = [],
  type = "website",
  noindex = false,
  data = [],
}: {
  path: string;
  title: string;
  description: string;
  /** The pages between Home and this one, ending with this one. */
  crumbs?: Crumb[];
  type?: "website" | "article";
  noindex?: boolean;
  data?: Record<string, unknown>[];
}) {
  const url = absoluteUrl(path);
  const trail = crumbs.length
    ? [
        {
          "@type": "BreadcrumbList",
          itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: absoluteUrl(crumb.path),
          })),
        },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [...trail, ...data].map(jsonLd),
  };
}

/** The company, as Google and other search engines should understand it. Unknown details are left out. */
export function businessData(content: SiteContent | undefined) {
  const settings = content?.settings ?? defaultSettings;
  return {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.name,
    alternateName: ["MOH SHINE", "Moh Shine Cleaners"],
    slogan: site.tagline,
    description:
      "Cleaning, fumigation and pest control, movers, cleaning staff and cleaning products for homes and businesses in Nairobi, Kenya.",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/og.jpg"),
    telephone: `+${phoneDigits(settings.phone || defaultSettings.phone)}`,
    ...(settings.email ? { email: settings.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(settings.address ? { streetAddress: settings.address } : {}),
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    areaServed: { "@type": "City", name: "Nairobi" },
    currenciesAccepted: "KES",
    knowsAbout: [
      "House cleaning",
      "Office cleaning",
      "Industrial cleaning",
      "Post-construction cleaning",
      "Fumigation",
      "Pest control",
      "House moving",
      "Office relocation",
      "Cleaning products",
    ],
  };
}
