"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, Product } from "@/lib/products";

export type CartItem = {
  slug: string;
  size: string;
  color: string;
  qty: number;
};

export type CartEntry = CartItem & { product: Product };

type CartContextValue = {
  items: CartEntry[];
  count: number;
  subtotal: number;
  addItem: (slug: string, size: string, color: string, qty?: number) => void;
  updateQty: (slug: string, size: string, color: string, qty: number) => void;
  removeItem: (slug: string, size: string, color: string) => void;
  clearCart: () => void;
  hydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "lume-cart";

function sameVariant(a: CartItem, slug: string, size: string, color: string) {
  return a.slug === slug && a.size === size && a.color === color;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setRaw(JSON.parse(stored));
    } catch {
      /* carrinho corrompido: começa vazio */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
  }, [raw, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const items = raw
      .map((item) => ({ ...item, product: getProduct(item.slug) }))
      .filter((item): item is CartEntry => item.product !== undefined);
    return {
      items,
      count: items.reduce((acc, i) => acc + i.qty, 0),
      subtotal: items.reduce((acc, i) => acc + i.qty * i.product.price, 0),
      hydrated,
      addItem: (slug, size, color, qty = 1) =>
        setRaw((prev) => {
          const existing = prev.find((i) => sameVariant(i, slug, size, color));
          if (existing) {
            return prev.map((i) =>
              sameVariant(i, slug, size, color) ? { ...i, qty: i.qty + qty } : i
            );
          }
          return [...prev, { slug, size, color, qty }];
        }),
      updateQty: (slug, size, color, qty) =>
        setRaw((prev) =>
          qty <= 0
            ? prev.filter((i) => !sameVariant(i, slug, size, color))
            : prev.map((i) => (sameVariant(i, slug, size, color) ? { ...i, qty } : i))
        ),
      removeItem: (slug, size, color) =>
        setRaw((prev) => prev.filter((i) => !sameVariant(i, slug, size, color))),
      clearCart: () => setRaw([]),
    };
  }, [raw, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de <CartProvider>");
  return ctx;
}
