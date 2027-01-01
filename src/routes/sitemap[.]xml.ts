import { createFileRoute } from "@tanstack/react-router";

import { articles } from "@/lib/articles";
import { getSiteContent } from "@/lib/content.functions";
import { absoluteUrl } from "@/lib/seo";
import { serviceCatalogue } from "@/lib/service-catalogue";
import { areaSlug } from "@/lib/site-content";
import { listProducts } from "@/lib/shop.functions";

// Left out on purpose: /checkout, /admin and /our-work (until it has real project photos).
const pages = [
  "/",
  "/cleaning",
  "/cleaning/domestic",
  "/cleaning/commercial",
  "/cleaning/industrial",
  "/cleaning/post-construction",
  "/cleaning/specialist",
  "/fumigation",
  "/movers",
  "/staffing",
  "/products",
  "/industries",
  "/about",
  "/contact",
  "/quote",
  "/booking",
  "/blog",
  "/estimate",
  "/plans",
  "/moving-checklist",
  "/track",
  "/refer",
  "/areas",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // The rest of the list is still useful if the products cannot be read.
        const [products, { extras }] = await Promise.all([
          listProducts().catch(() => []),
          getSiteContent(),
        ]);
        const urls = [
          ...pages.map((path) => ({ path, date: "" })),
          ...serviceCatalogue.map((service) => ({ path: `/services/${service.slug}`, date: "" })),
          ...products.map((product) => ({ path: `/products/${product.slug}`, date: "" })),
          ...(extras.jobs.length ? [{ path: "/our-work", date: "" }] : []),
          ...extras.areas.map((area) => ({ path: `/areas/${areaSlug(area.name)}`, date: "" })),
          ...articles.map((article) => ({ path: `/blog/${article.slug}`, date: article.date })),
        ];
        const body = urls
          .map(
            ({ path, date }) =>
              `  <url><loc>${absoluteUrl(path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`,
          )
          .join("\n");
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
          {
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=0, s-maxage=3600",
            },
          },
        );
      },
    },
  },
});
