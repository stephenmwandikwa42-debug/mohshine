import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { defaultSettings, phoneDigits, readContent, type SiteSettings } from "@/lib/site-content";
import { errorText, saveContent } from "./data";

const isPhone = (value: string) => /^\d{10,15}$/.test(phoneDigits(value));

export function ContactEditor() {
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void supabase
      .from("site_content")
      .select("kind, key, value")
      .eq("kind", "settings")
      .then(({ data, error }) => {
        if (error) setFailed(true);
        else setForm(readContent(data).settings ?? defaultSettings);
      });
  }, []);

  if (failed) {
    return <p className="p-10">Contact details could not be loaded. Refresh the page to retry.</p>;
  }
  if (!form) return <p className="p-10 text-muted-foreground">Loading contact details…</p>;

  const set = (change: Partial<SiteSettings>) => setForm({ ...form, ...change });

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!form) return;
    if (!isPhone(form.phone) || !isPhone(form.whatsapp)) {
      toast.error("Enter full phone numbers, for example +254 712 691163.");
      return;
    }
    setBusy(true);
    try {
      await saveContent("settings", "contact", {
        phone: form.phone.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        hours: form.hours.map(({ day, time }) => ({ day: day.trim(), time: time.trim() })),
      });
      toast.success("Saved. Your contact details are updated across the website.");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-5 lg:p-10">
      <form onSubmit={(event) => void save(event)} className="mx-auto max-w-2xl space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold">Contact details</h2>
          <p className="mt-2 text-muted-foreground">
            Used in the header, footer, contact page and every call and WhatsApp button.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="c-phone">Phone number</Label>
            <Input
              id="c-phone"
              type="tel"
              required
              maxLength={30}
              value={form.phone}
              onChange={(e) => set({ phone: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
          <div>
            <Label htmlFor="c-whatsapp">WhatsApp number</Label>
            <Input
              id="c-whatsapp"
              type="tel"
              required
              maxLength={30}
              value={form.whatsapp}
              onChange={(e) => set({ whatsapp: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="c-email">Email address</Label>
          <Input
            id="c-email"
            type="email"
            maxLength={200}
            value={form.email}
            onChange={(e) => set({ email: e.target.value })}
            className="mt-2 text-base"
          />
        </div>
        <div>
          <Label htmlFor="c-address">Office address</Label>
          <Input
            id="c-address"
            maxLength={300}
            value={form.address}
            onChange={(e) => set({ address: e.target.value })}
            className="mt-2 text-base"
          />
        </div>
        <fieldset>
          <legend className="text-sm font-medium">Business hours</legend>
          <div className="mt-3 space-y-3">
            {form.hours.map((entry, index) => {
              const change = (part: Partial<typeof entry>) =>
                set({ hours: form.hours.map((h, i) => (i === index ? { ...h, ...part } : h)) });
              return (
                <div key={index} className="grid grid-cols-2 gap-3">
                  <Input
                    aria-label={`Days, line ${index + 1}`}
                    required
                    maxLength={60}
                    value={entry.day}
                    onChange={(e) => change({ day: e.target.value })}
                    className="text-base"
                  />
                  <Input
                    aria-label={`Hours, line ${index + 1}`}
                    required
                    maxLength={60}
                    value={entry.time}
                    onChange={(e) => change({ time: e.target.value })}
                    className="text-base"
                  />
                </div>
              );
            })}
          </div>
        </fieldset>
        <Button type="submit" disabled={busy}>
          {busy ? "Saving…" : "Save and publish"}
        </Button>
      </form>
    </div>
  );
}
