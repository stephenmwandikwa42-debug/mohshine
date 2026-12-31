import { Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { formatKes } from "@/lib/cart";
import { productPicture } from "@/lib/images";
import { productAreas } from "@/lib/product-areas";
import { errorText } from "./data";
import { PhotoPicker } from "./PhotoPicker";

type Product = Tables<"products">;
type Draft = Omit<Product, "id" | "created_at" | "updated_at" | "slug" | "uses" | "price_kes"> & {
  id: string | null;
  uses: string;
  price_kes: string;
};

const blank = (position: number): Draft => ({
  id: null,
  name: "",
  summary: "",
  description: "",
  uses: "",
  pack_size: "5 litres",
  price_kes: "",
  price_confirmed: true,
  image_key: "hygiene",
  image_url: null,
  areas: [],
  is_active: true,
  sort_order: position,
});

const toDraft = (product: Product): Draft => ({
  ...product,
  uses: product.uses.join("\n"),
  price_kes: String(Number(product.price_kes)),
});

const slugify = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function ProductForm({ product, onDone }: { product: Draft; onDone: (changed: boolean) => void }) {
  const [draft, setDraft] = useState(product);
  const [busy, setBusy] = useState(false);
  const set = (change: Partial<Draft>) => setDraft((current) => ({ ...current, ...change }));

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const slug = slugify(draft.name);
    if (!slug) {
      toast.error("Give the product a name using letters or numbers.");
      return;
    }
    const values = {
      name: draft.name.trim(),
      summary: draft.summary.trim(),
      description: draft.description.trim(),
      uses: draft.uses
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      pack_size: draft.pack_size.trim(),
      price_kes: Number(draft.price_kes),
      price_confirmed: draft.price_confirmed,
      image_url: draft.image_url,
      areas: draft.areas,
      is_active: draft.is_active,
      sort_order: draft.sort_order,
    };
    setBusy(true);
    try {
      const { data, error } = draft.id
        ? await supabase.from("products").update(values).eq("id", draft.id).select("id")
        : await supabase
            .from("products")
            .insert({ ...values, slug })
            .select("id");
      if (error?.code === "23505") throw new Error("A product with this name already exists.");
      if (error) throw new Error(`Not saved: ${error.message}`);
      if (!data.length) throw new Error("Not saved. Sign in again and retry.");
      toast.success("Saved. The shop is updated.");
      onDone(true);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!draft.id) return;
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
    setBusy(true);
    const { error } = await supabase.from("products").delete().eq("id", draft.id);
    setBusy(false);
    if (error) {
      toast.error(`Not deleted: ${error.message}`);
      return;
    }
    toast.success("Product deleted.");
    onDone(true);
  }

  return (
    <form onSubmit={(event) => void save(event)} className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold">
          {draft.id ? product.name : "New product"}
        </h2>
        <div className="flex gap-2">
          <Button type="button" variant="outline" disabled={busy} onClick={() => onDone(false)}>
            Cancel
          </Button>
          <Button type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save and publish"}
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_18rem]">
        <div className="space-y-5">
          <div>
            <Label htmlFor="p-name">Name</Label>
            <Input
              id="p-name"
              required
              maxLength={120}
              value={draft.name}
              onChange={(e) => set({ name: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="p-price">Price (KES)</Label>
              <Input
                id="p-price"
                required
                type="number"
                inputMode="decimal"
                min={0}
                max={9999999}
                step="any"
                value={draft.price_kes}
                onChange={(e) => set({ price_kes: e.target.value })}
                className="mt-2 text-base"
              />
            </div>
            <div>
              <Label htmlFor="p-pack">Pack size</Label>
              <Input
                id="p-pack"
                required
                maxLength={60}
                value={draft.pack_size}
                onChange={(e) => set({ pack_size: e.target.value })}
                className="mt-2 text-base"
              />
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Checkbox
              id="p-confirmed"
              checked={draft.price_confirmed}
              onCheckedChange={(v) => set({ price_confirmed: v === true })}
            />
            <Label htmlFor="p-confirmed" className="font-normal leading-snug">
              This price is final. If unticked, the shop says prices are confirmed before delivery.
            </Label>
          </div>
          <div>
            <Label htmlFor="p-summary">Short description</Label>
            <Input
              id="p-summary"
              required
              maxLength={200}
              value={draft.summary}
              onChange={(e) => set({ summary: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
          <div>
            <Label htmlFor="p-description">Full description</Label>
            <Textarea
              id="p-description"
              required
              rows={5}
              maxLength={4000}
              value={draft.description}
              onChange={(e) => set({ description: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
          <div>
            <Label htmlFor="p-uses">What it is used for, one per line</Label>
            <Textarea
              id="p-uses"
              rows={4}
              maxLength={2000}
              value={draft.uses}
              onChange={(e) => set({ uses: e.target.value })}
              className="mt-2 text-base"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-medium">Photo</p>
            <PhotoPicker
              src={productPicture(draft).src}
              folder="products"
              onUploaded={(url) => set({ image_url: url })}
            />
            {draft.image_url !== product.image_url ? (
              <p className="mt-2 text-sm text-muted-foreground">Save to use the new photo.</p>
            ) : null}
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Shop filters</legend>
            <div className="mt-3 space-y-3">
              {productAreas.map((area) => (
                <div key={area} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`area-${area}`}
                    checked={draft.areas.includes(area)}
                    onCheckedChange={(v) =>
                      set({
                        areas:
                          v === true
                            ? [...draft.areas, area]
                            : draft.areas.filter((item) => item !== area),
                      })
                    }
                  />
                  <Label htmlFor={`area-${area}`} className="font-normal">
                    {area}
                  </Label>
                </div>
              ))}
            </div>
          </fieldset>
          <div>
            <Label htmlFor="p-order">Position in the shop</Label>
            <Input
              id="p-order"
              required
              type="number"
              min={0}
              max={9999}
              value={draft.sort_order}
              onChange={(e) => set({ sort_order: Math.trunc(Number(e.target.value)) })}
              className="mt-2 w-28 text-base"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox
              id="p-active"
              checked={draft.is_active}
              onCheckedChange={(v) => set({ is_active: v === true })}
            />
            <Label htmlFor="p-active" className="font-normal">
              Show in the shop
            </Label>
          </div>
          {draft.id ? (
            <Button
              type="button"
              variant="outline"
              className="w-full text-destructive"
              disabled={busy}
              onClick={() => void remove()}
            >
              Delete product
            </Button>
          ) : null}
        </div>
      </div>
    </form>
  );
}

export function ProductsEditor() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("sort_order")
      .order("name");
    if (error) toast.error(`Products could not be loaded: ${error.message}`);
    setProducts(data ?? []);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex-1 overflow-y-auto p-5 lg:p-10">
      {draft ? (
        <ProductForm
          key={draft.id ?? "new"}
          product={draft}
          onDone={(changed) => {
            setDraft(null);
            if (changed) void load();
          }}
        />
      ) : (
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">Products</h2>
            <Button
              onClick={() =>
                setDraft(blank(Math.max(0, ...(products ?? []).map((p) => p.sort_order)) + 1))
              }
            >
              <Plus /> Add product
            </Button>
          </div>
          {products === null ? (
            <p className="mt-8 text-muted-foreground">Loading products…</p>
          ) : products.length === 0 ? (
            <p className="mt-8 text-muted-foreground">No products yet. Add your first one.</p>
          ) : (
            <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
              {products.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => setDraft(toDraft(product))}
                    className="flex w-full items-center gap-4 p-3 text-left hover:bg-accent"
                  >
                    <img
                      src={productPicture(product).src}
                      alt=""
                      className="size-14 shrink-0 rounded-md object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{product.name}</span>
                      <span className="block text-sm text-muted-foreground">
                        {product.pack_size}
                        {product.is_active ? "" : ", hidden from the shop"}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block font-bold text-primary">
                        {formatKes(Number(product.price_kes))}
                      </span>
                      {product.price_confirmed ? null : (
                        <span className="block text-sm text-muted-foreground">Not final</span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
