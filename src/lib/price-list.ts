export const homeSizes = [
  { id: "s1", label: "Bedsitter or 1 bedroom" },
  { id: "s2", label: "2 bedrooms" },
  { id: "s3", label: "3 bedrooms" },
  { id: "s4", label: "4 bedrooms or more" },
] as const;

/** Priced by the size of the home. The admin area stores a starting price for each `${id}-${size}`. */
export const sizedServices = [
  { id: "regular", label: "Regular house cleaning", quote: "domestic" },
  { id: "deep", label: "Deep cleaning", quote: "domestic" },
  { id: "movein", label: "Move-in or move-out cleaning", quote: "domestic" },
  { id: "fumigation", label: "Fumigation", quote: "fumigation" },
  { id: "moving", label: "House moving", quote: "movers" },
] as const;

/** Priced per item. */
export const countedServices = [
  { id: "sofa", label: "Sofa cleaning", unit: "seats" },
  { id: "carpet", label: "Carpet cleaning", unit: "carpets" },
  { id: "mattress", label: "Mattress cleaning", unit: "mattresses" },
] as const;

export type Choice = { size: string; services: string[]; counts: Record<string, number> };

/** Adds up the known starting prices, and lists what still needs a price from the team. */
export function estimate(choice: Choice, prices: Record<string, number>) {
  const lines: { label: string; unit?: string; count?: number; price: number | undefined }[] = [];
  for (const service of sizedServices) {
    if (!choice.services.includes(service.id)) continue;
    lines.push({ label: service.label, price: prices[`${service.id}-${choice.size}`] });
  }
  for (const item of countedServices) {
    const count = choice.counts[item.id] ?? 0;
    if (count < 1) continue;
    const price = prices[item.id];
    lines.push({
      label: item.label,
      unit: item.unit,
      count,
      price: price === undefined ? undefined : price * count,
    });
  }
  return {
    lines,
    total: lines.reduce((sum, line) => sum + (line.price ?? 0), 0),
    complete: lines.every((line) => line.price !== undefined),
  };
}
