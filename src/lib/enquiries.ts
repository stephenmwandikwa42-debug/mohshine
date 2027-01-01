/** BK for a booking, SR for a request. Orders get theirs (OR) from the database. */
export const newReference = (prefix: "BK" | "SR") =>
  `${prefix}-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;

export const statuses = [
  { id: "new", admin: "New", customer: "Received" },
  { id: "called", admin: "Called", customer: "We are confirming the details" },
  { id: "confirmed", admin: "Confirmed", customer: "Confirmed" },
  { id: "on_the_way", admin: "On the way", customer: "On the way" },
  { id: "done", admin: "Done", customer: "Completed" },
  { id: "cancelled", admin: "Cancelled", customer: "Cancelled" },
] as const;

export const statusIndex = (id: string) => statuses.findIndex((status) => status.id === id);
