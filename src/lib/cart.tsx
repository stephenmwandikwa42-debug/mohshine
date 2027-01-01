import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartLine = {
  slug: string;
  name: string;
  packSize: string;
  price: number;
  quantity: number;
};

type CartValue = {
  lines: CartLine[];
  count: number;
  total: number;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "mohshine.cart.v1";

const CartContext = createContext<CartValue | null>(null);

function readStored(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CartLine[];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    setLines(readStored());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const add = useCallback((line: Omit<CartLine, "quantity">, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((item) => item.slug === line.slug);
      if (existing) {
        return current.map((item) =>
          item.slug === line.slug
            ? { ...item, quantity: Math.min(item.quantity + quantity, 999) }
            : item,
        );
      }
      return [...current, { ...line, quantity: Math.max(1, quantity) }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((item) => item.slug !== slug)
        : current.map((item) =>
            item.slug === slug ? { ...item, quantity: Math.min(quantity, 999) } : item,
          ),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
      add,
      setQuantity,
      remove,
      clear,
    }),
    [lines, add, setQuantity, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

export function formatKes(amount: number) {
  return `KES ${Math.round(amount).toLocaleString("en-KE")}`;
}

const LAST_ORDER = "mohshine.lastOrder.v1";

/** Kept on this phone only: product names and amounts, nothing about the customer. */
export function rememberOrder(lines: CartLine[]) {
  try {
    window.localStorage.setItem(
      LAST_ORDER,
      JSON.stringify(lines.map(({ slug, quantity }) => ({ slug, quantity }))),
    );
  } catch {
    // Ordering again is only a shortcut.
  }
}

export function lastOrder(): { slug: string; quantity: number }[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(LAST_ORDER) ?? "[]");
    return Array.isArray(saved)
      ? saved.filter((line) => typeof line?.slug === "string" && line.quantity > 0)
      : [];
  } catch {
    return [];
  }
}
