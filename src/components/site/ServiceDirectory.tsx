import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { heroImages, placeImages, type Picture } from "@/lib/images";
import { serviceCatalogue, type ServiceCategory } from "@/lib/service-catalogue";
import { cn } from "@/lib/utils";

type Group = {
  title: string;
  text: string;
  to: string;
  cta: string;
  image: Picture;
  categories: ServiceCategory[];
};

const groups: Group[] = [
  {
    title: "Cleaning",
    text: "Homes, offices, factories and newly built spaces, from a single sofa to a full site.",
    to: "/cleaning",
    cta: "All cleaning services",
    image: placeImages["Commercial Buildings"] ?? heroImages.cleaning,
    categories: ["Cleaning"],
  },
  {
    title: "Fumigation",
    text: "We inspect first, treat the right areas, then tell you when it is safe to return.",
    to: "/fumigation",
    cta: "All fumigation services",
    image: heroImages.fumigation,
    categories: ["Fumigation"],
  },
  {
    title: "Moving",
    text: "Homes, offices, warehouses and machinery, with cleaning at both ends if you need it.",
    to: "/movers",
    cta: "All moving services",
    image: heroImages.movers,
    categories: ["Domestic Movers", "Industrial Movers"],
  },
  {
    title: "Cleaning staff",
    text: "Cleaners supplied to offices, apartments, institutions and factories that need them regularly.",
    to: "/staffing",
    cta: "How staffing works",
    image: heroImages.staffing,
    categories: [],
  },
  {
    title: "Cleaning products",
    text: "Detergents and hygiene products we make and supply, for one home or a whole facility.",
    to: "/products",
    cta: "Shop products",
    image: heroImages.products,
    categories: [],
  },
];

export function ServiceDirectory() {
  const [open, setOpen] = useState(0);
  const current = groups[open] ?? groups[0]!;

  return (
    <section id="services" className="scroll-mt-24 py-16 lg:py-28">
      <div className="container-page">
        <h2 className="max-w-3xl text-3xl font-semibold leading-[1.08] sm:text-4xl lg:text-5xl">
          Everything your property needs, under one name
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="border-t border-primary-dark">
            {groups.map((group, index) => {
              const isOpen = open === index;
              const items = serviceCatalogue.filter((s) => group.categories.includes(s.category));
              return (
                <div key={group.title} className="border-b border-border">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`services-${index}`}
                      onClick={() => setOpen(index)}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 py-5 text-left text-2xl font-semibold tracking-tight sm:text-3xl",
                        isOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {group.title}
                      {isOpen ? (
                        <Minus className="size-6 shrink-0 text-primary" aria-hidden="true" />
                      ) : (
                        <Plus className="size-6 shrink-0 text-primary" aria-hidden="true" />
                      )}
                    </button>
                  </h3>
                  <div id={`services-${index}`} hidden={!isOpen} className="pb-8">
                    <img
                      src={group.image.src}
                      alt={group.image.alt}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      className="mb-6 aspect-[16/10] w-full object-cover lg:hidden"
                    />
                    <p className="max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
                      {group.text}
                    </p>
                    {items.length ? (
                      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                        {items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to="/services/$slug"
                              params={{ slug: item.slug }}
                              className="block py-2 text-base font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary"
                            >
                              {item.title.replace(/ Services$/, "")}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <Link
                      to={group.to}
                      className="btn mt-6 border border-primary-dark text-primary-dark hover:bg-secondary"
                    >
                      {group.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hidden lg:block">
            <img
              src={current.image.src}
              alt={current.image.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="sticky top-32 aspect-[4/5] max-h-[calc(100svh-10rem)] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
