import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import { useEffect, useState } from "react";

import { CTABand, PageHero, Section } from "@/components/site/ui";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useText } from "@/lib/content";
import { heroImages } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/moving-checklist")({
  head: () =>
    seo({
      path: "/moving-checklist",
      title: "Moving House Checklist for Kenya | MOH SHINE",
      description:
        "A free moving checklist to tick off on your phone: what to do a month before, the week before, on moving day and after you arrive.",
      crumbs: [
        { name: "Movers", path: "/movers" },
        { name: "Moving Checklist", path: "/moving-checklist" },
      ],
    }),
  component: Page,
});

const groups = [
  {
    title: "Four Weeks Before",
    tasks: [
      "Give your landlord or agent written notice, as your lease requires",
      "Ask for moving quotes and choose a date",
      "Sort your things: keep, give away, sell or throw away",
      "Start collecting boxes, tape and newspaper",
    ],
  },
  {
    title: "Two Weeks Before",
    tasks: [
      "Confirm the date and time with the movers",
      "Ask both buildings about gate passes, lifts and allowed moving hours",
      "Book cleaning or fumigation of the new house while it is empty",
      "Arrange the move of your internet connection",
      "Pack things you rarely use",
    ],
  },
  {
    title: "The Week Before",
    tasks: [
      "Write the room and contents on every box",
      "Finish the food in the fridge and freezer",
      "Take photos of the new house before anything goes in",
      "Keep IDs, documents, jewellery and medicine in one bag that stays with you",
    ],
  },
  {
    title: "The Day Before",
    tasks: [
      "Empty and defrost the fridge",
      "Charge phones and keep the chargers in your own bag",
      "Pack a bag for the first night: bedding, clothes, soap and snacks",
      "Note the electricity token balance and the water meter reading",
    ],
  },
  {
    title: "Moving Day",
    tasks: [
      "Check every room, cupboard and balcony before you leave",
      "Close the gas cylinder and carry it upright",
      "Count the boxes in and out of the truck",
      "Hand over the keys and get a signed note",
    ],
  },
  {
    title: "After You Arrive",
    tasks: [
      "Put the beds together first",
      "Check furniture and appliances for damage",
      "Let the fridge stand before you switch it on, as its manual advises",
      "Follow up on your old deposit",
      "Tell your bank, school and employer your new address",
    ],
  },
];

const total = groups.reduce((sum, group) => sum + group.tasks.length, 0);
const KEY = "mohshine.moving.v1";

function Page() {
  const tx = useText();
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(saved.filter((item) => typeof item === "string"));
    } catch {
      // Nothing saved on this phone.
    }
  }, []);

  function save(next: string[]) {
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // The list still works, it is just not remembered.
    }
  }

  return (
    <>
      <PageHero
        form
        image={heroImages.movers.src}
        imageAlt={heroImages.movers.alt}
        eyebrow="Moving Checklist"
        title="Moving House, Step by Step"
        intro="Tick things off as you go. Your ticks stay on this phone or computer."
      />
      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1 basis-64">
            <p className="font-semibold" aria-live="polite">
              {done.length} {tx("of")} {total} {tx("done")}
            </p>
            <div className="mt-2 h-2.5 max-w-md overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${(done.length / total) * 100}%` }}
              />
            </div>
          </div>
          <div className="flex gap-2 print:hidden">
            {done.length ? (
              <Button type="button" variant="ghost" className="h-11" onClick={() => save([])}>
                {tx("Clear ticks")}
              </Button>
            ) : null}
            <Button type="button" variant="outline" className="h-11" onClick={() => window.print()}>
              <Printer /> {tx("Print")}
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {groups.map((group) => (
            <section
              key={group.title}
              className="rounded-lg border border-border bg-card p-5 shadow-card sm:p-6"
            >
              <h2 className="font-display text-lg font-bold">{tx(group.title)}</h2>
              <ul className="mt-3">
                {group.tasks.map((task) => {
                  const ticked = done.includes(task);
                  return (
                    <li key={task}>
                      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-base leading-snug lg:text-sm">
                        <Checkbox
                          checked={ticked}
                          onCheckedChange={() =>
                            save(ticked ? done.filter((item) => item !== task) : [...done, task])
                          }
                          className="size-5 shrink-0"
                        />
                        <span className={ticked ? "text-muted-foreground line-through" : ""}>
                          {tx(task)}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {group.title === "Two Weeks Before" ? (
                <Link
                  to="/estimate"
                  className="tap mt-1 text-sm font-bold text-primary print:hidden"
                >
                  {tx("Get a price for moving, cleaning and fumigation")}
                </Link>
              ) : null}
            </section>
          ))}
        </div>
      </Section>
      <CTABand
        title="Get Moving Quote"
        text="Share your pickup location, destination and requirements so we can prepare an accurate quote."
        showSiteVisit={false}
      />
    </>
  );
}
