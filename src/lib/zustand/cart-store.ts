"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../products";

export type CartItem = {
  id: string;       // product.id
  slug: string;
  name: string;
  price: number;    // brutto
  qty: number;
  image?: string;
  vat?: number;
};

type CartState = {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (p, qty = 1) => {
        const items = [...get().items];
        const i = items.findIndex(it => it.id === p.id);
        if (i >= 0) {
          items[i] = { ...items[i], qty: items[i].qty + qty };
        } else {
          items.push({
            id: p.id, slug: p.slug, name: p.name,
            price: p.price, qty, image: p.image, vat: p.vat ?? 0.19
          });
        }
        set({ items });
      },
      remove: (id) => set({ items: get().items.filter(i => i.id !== id) }),
      setQty: (id, qty) => {
        if (qty <= 0) return set({ items: get().items.filter(i => i.id !== id) });
        set({
          items: get().items.map(i => (i.id === id ? { ...i, qty } : i))
        });
      },
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    { name: "mielke-cart" }
  )
);