import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { countedServices, homeSizes, sizedServices } from "@/lib/price-list";
import { areaSlug, readContent, type Extras } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { errorText, saveContent } from "./data";
import { PhotoPicker } from "./PhotoPicker";

type SaveExtra = <K extends keyof Extras>(key: K, value: Extras[K]) => Promise<boolean>;

const sections = [
  { id: "prices", label: "Prices" },
  { id: "reviews", label: "Reviews" },
  { id: "jobs", label: "Job photos" },
  { id: "areas", label: "Areas" },
  { id: "business", label: "Offers & M-Pesa" },
] as const;

function PricesForm({ value, save }: { value: Extras["prices"]; save: SaveExtra }) {
  const [prices, setPrices] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(value).map(([key, price]) => [key, String(price)])),
  );
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const entries = Object.entries(prices)
      .map(([key, price]) => [key, Number(price)] as const)
      .filter(([, price]) => price > 0);
    setBusy(true);
    await save("prices", Object.fromEntries(entries));
    setBusy(false);
  }

  const field = (key: string, label: string) => (
    <Input
      type="number"
      inputMode="numeric"
      min={0}
      step={1}
      aria-label={label}
      placeholder="KES"
      value={prices[key] ?? ""}
      onChange={(event) => setPrices({ ...prices, [key]: event.target.value })}
    />
  );

  return (
    <form onSubmit={(event) => void submit(event)}>
      <p className="text-muted-foreground">
        Your lowest price for each job. Visitors see “from KES …” on the price estimate page. Leave
        a box empty and they see “We will confirm” instead.
      </p>
      <div className="mt-6 space-y-6">
        {sizedServices.map((service) => (
          <fieldset key={service.id}>
            <legend className="font-semibold">{service.label}</legend>
            <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {homeSizes.map((size) => (
                <div key={size.id}>
                  <span className="mb-1 block text-sm text-muted-foreground">{size.label}</span>
                  {field(`${service.id}-${size.id}`, `${service.label}, ${size.label}`)}
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend className="font-semibold">Extras</legend>
          <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {countedServices.map((item) => (
              <div key={item.id}>
                <span className="mb-1 block text-sm text-muted-foreground">
                  {item.label}, price for one
                </span>
                {field(item.id, item.label)}
              </div>
            ))}
          </div>
        </fieldset>
      </div>
      <Button type="submit" disabled={busy} className="mt-8 h-11">
        {busy ? "Saving…" : "Save and publish"}
      </Button>
    </form>
  );
}

type Field<T> = {
  key: keyof T & string;
  label: string;
  type?: "long" | "photo";
  optional?: boolean;
  hint?: string;
};

/** A list the owner can add to, change and remove from. Nothing is published until Save. */
function ListForm<T extends Record<string, string>>({
  value,
  fields,
  blank,
  noun,
  intro,
  check,
  onSave,
}: {
  value: T[];
  fields: Field<T>[];
  blank: T;
  noun: string;
  intro: string;
  check?: (items: T[]) => string | undefined;
  onSave: (items: T[]) => Promise<boolean>;
}) {
  const [items, setItems] = useState(value);
  const [busy, setBusy] = useState(false);
  const changed = JSON.stringify(items) !== JSON.stringify(value);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const clean = items.map(
      (item) => Object.fromEntries(Object.entries(item).map(([k, v]) => [k, v.trim()])) as T,
    );
    const missing = clean.some((item) =>
      fields.some((field) => !field.optional && !item[field.key]),
    );
    const problem = missing
      ? `Fill in every box, or remove the ${noun} you are not using.`
      : check?.(clean);
    if (problem) {
      toast.error(problem);
      return;
    }
    setBusy(true);
    if (await onSave(clean)) setItems(clean);
    setBusy(false);
  }

  return (
    <form onSubmit={(event) => void submit(event)}>
      <p className="text-muted-foreground">{intro}</p>
      <ul className="mt-6 space-y-5">
        {items.map((item, index) => {
          const set = (key: keyof T, next: string) =>
            setItems((current) =>
              current.map((other, i) => (i === index ? { ...other, [key]: next } : other)),
            );
          return (
            <li key={index} className="rounded-lg border border-border bg-card p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field) => {
                  const id = `${noun}-${index}-${field.key}`;
                  return (
                    <div key={field.key} className={cn(field.type === "long" && "sm:col-span-2")}>
                      <Label htmlFor={id}>
                        {field.label}
                        {field.optional ? " (optional)" : ""}
                      </Label>
                      <div className="mt-2">
                        {field.type === "photo" ? (
                          <PhotoPicker
                            src={item[field.key] ?? ""}
                            folder="jobs"
                            onUploaded={(url) => set(field.key, url)}
                          />
                        ) : field.type === "long" ? (
                          <Textarea
                            id={id}
                            rows={3}
                            maxLength={800}
                            value={item[field.key] ?? ""}
                            onChange={(event) => set(field.key, event.target.value)}
                            className="text-base"
                          />
                        ) : (
                          <Input
                            id={id}
                            maxLength={120}
                            value={item[field.key] ?? ""}
                            onChange={(event) => set(field.key, event.target.value)}
                          />
                        )}
                      </div>
                      {field.hint ? (
                        <p className="mt-1.5 text-sm text-muted-foreground">{field.hint}</p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <Button
                type="button"
                variant="ghost"
                className="mt-3 h-11 text-destructive"
                onClick={() => setItems(items.filter((_, i) => i !== index))}
              >
                <Trash2 /> Remove this {noun}
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-11"
          disabled={items.length >= 30}
          onClick={() => setItems([...items, { ...blank }])}
        >
          <Plus /> Add {noun === "area" ? "an" : "a"} {noun}
        </Button>
        <Button type="submit" disabled={busy || !changed} className="h-11">
          {busy ? "Saving…" : "Save and publish"}
        </Button>
      </div>
    </form>
  );
}

function BusinessForm({ value, save }: { value: Extras["business"]; save: SaveExtra }) {
  const [form, setForm] = useState(value);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      ...form,
      googleReviewUrl: form.googleReviewUrl.trim(),
      referralOffer: form.referralOffer.trim(),
      mpesaNumber: form.mpesaNumber.replace(/\s/g, ""),
    };
    if (next.googleReviewUrl && !next.googleReviewUrl.startsWith("https://")) {
      toast.error("The Google review link must start with https://");
      return;
    }
    if (next.mpesaNumber && !/^\d{5,8}$/.test(next.mpesaNumber)) {
      toast.error("A Till or Paybill number has 5 to 8 digits. Check it carefully.");
      return;
    }
    setBusy(true);
    if (await save("business", next)) setForm(next);
    setBusy(false);
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="max-w-2xl space-y-6">
      <div>
        <Label htmlFor="b-review">Google review link</Label>
        <Input
          id="b-review"
          type="url"
          value={form.googleReviewUrl}
          onChange={(event) => setForm({ ...form, googleReviewUrl: event.target.value })}
          className="mt-2"
        />
        <p className="mt-1.5 text-sm text-muted-foreground">
          In your Google Business Profile, choose “Ask for reviews” and copy the link.
        </p>
      </div>
      <div>
        <Label htmlFor="b-offer">Thank-you for referring a friend</Label>
        <Textarea
          id="b-offer"
          rows={3}
          maxLength={500}
          value={form.referralOffer}
          onChange={(event) => setForm({ ...form, referralOffer: event.target.value })}
          className="mt-2 text-base"
        />
        <p className="mt-1.5 text-sm text-muted-foreground">
          Say what they get and when. Leave empty to show no offer.
        </p>
      </div>
      <fieldset>
        <legend className="text-sm font-medium">M-Pesa payment number</legend>
        <div className="mt-2 grid grid-cols-[8rem_1fr] gap-3">
          <select
            aria-label="Type of number"
            value={form.mpesaType}
            onChange={(event) =>
              setForm({ ...form, mpesaType: event.target.value as "Till" | "Paybill" })
            }
            className="h-12 rounded-md border border-input bg-background px-3 text-base lg:h-10"
          >
            <option>Till</option>
            <option>Paybill</option>
          </select>
          <Input
            aria-label="Till or Paybill number"
            inputMode="numeric"
            value={form.mpesaNumber}
            onChange={(event) => setForm({ ...form, mpesaNumber: event.target.value })}
          />
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Shown to customers after they order, so they can pay you directly. Check every digit: the
          money goes to this number.
        </p>
      </fieldset>
      <Button type="submit" disabled={busy} className="h-11">
        {busy ? "Saving…" : "Save and publish"}
      </Button>
    </form>
  );
}

export function ExtrasEditor() {
  const [extras, setExtras] = useState<Extras | null>(null);
  const [failed, setFailed] = useState(false);
  const [section, setSection] = useState<(typeof sections)[number]["id"]>("prices");

  useEffect(() => {
    void supabase
      .from("site_content")
      .select("kind, key, value")
      .eq("kind", "settings")
      .then(({ data, error }) => {
        if (error) setFailed(true);
        else setExtras(readContent(data).extras);
      });
  }, []);

  if (!extras) {
    return (
      <p className="p-10 text-muted-foreground">
        {failed ? "This could not be loaded. Refresh the page to retry." : "Loading…"}
      </p>
    );
  }

  const save: SaveExtra = async (key, value) => {
    try {
      await saveContent("settings", key, value);
      setExtras((current) => (current ? { ...current, [key]: value } : current));
      toast.success("Saved. The website is updated.");
      return true;
    } catch (error) {
      toast.error(errorText(error));
      return false;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-2xl font-bold">Prices, reviews and more</h2>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Section">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={section === id}
              onClick={() => setSection(id)}
              className={cn(
                "min-h-11 rounded-full border px-5 text-sm font-bold",
                section === id
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card hover:border-primary",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6">
          {section === "prices" ? <PricesForm value={extras.prices} save={save} /> : null}
          {section === "reviews" ? (
            <ListForm
              key="reviews"
              value={extras.reviews}
              noun="review"
              intro="Only add words a real customer gave you, with their permission to publish them. The newest six at the top are shown on the home page."
              blank={{ name: "", area: "", service: "", text: "" }}
              fields={[
                { key: "name", label: "Customer name" },
                { key: "service", label: "Service they used" },
                { key: "area", label: "Area", optional: true, hint: "For example Kilimani" },
                { key: "text", label: "What they said", type: "long" },
              ]}
              onSave={(items) => save("reviews", items)}
            />
          ) : null}
          {section === "jobs" ? (
            <ListForm
              key="jobs"
              value={extras.jobs}
              noun="job"
              intro="Your own photos of the same spot, before and after the work. Ask the client first, and keep faces, number plates and house numbers out of the photos."
              blank={{ title: "", area: "", note: "", before: "", after: "" }}
              fields={[
                { key: "title", label: "What was done" },
                { key: "area", label: "Area", optional: true },
                { key: "before", label: "Before", type: "photo" },
                { key: "after", label: "After", type: "photo" },
                { key: "note", label: "Short description", type: "long", optional: true },
              ]}
              onSave={(items) => save("jobs", items)}
            />
          ) : null}
          {section === "areas" ? (
            <ListForm
              key="areas"
              value={extras.areas}
              noun="area"
              intro="Each area gets its own page that Google can find. Add only places you really go to, and describe each one in different words."
              blank={{ name: "", text: "" }}
              fields={[
                { key: "name", label: "Area" },
                {
                  key: "text",
                  label: "About your work there",
                  type: "long",
                  hint: "At least two sentences: the kind of homes or offices, and what you usually do there.",
                },
              ]}
              check={(items) => {
                const slugs = items.map((item) => areaSlug(item.name));
                if (slugs.some((slug) => !slug)) return "Use letters or numbers in the area name.";
                if (new Set(slugs).size < slugs.length) return "Two areas have the same name.";
                if (items.some((item) => item.text.length < 80)) {
                  return "Write a little more about each area, at least 80 letters.";
                }
                return undefined;
              }}
              onSave={(items) => save("areas", items)}
            />
          ) : null}
          {section === "business" ? <BusinessForm value={extras.business} save={save} /> : null}
        </div>
      </div>
    </div>
  );
}
