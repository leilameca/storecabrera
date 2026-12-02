"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { validLines, type CartLine } from "@/lib/whatsapp";
import { productById } from "@/data/products";
interface Shop {
  lines: CartLine[];
  favorites: string[];
  cartOpen: boolean;
  notice: string;
  add: (id: string, variant: string, quantity?: number) => void;
  quantity: (id: string, variant: string, n: number) => void;
  remove: (id: string, variant: string) => void;
  favorite: (id: string) => void;
  openCart: (open: boolean) => void;
  notify: (text: string) => void;
}
export const useShop = create<Shop>()(
  persist(
    (set) => ({
      lines: [],
      favorites: [],
      cartOpen: false,
      notice: "",
      add: (id, variant, quantity = 1) =>
        set((s) => {
          const entry = validLines([{ productId: id, variant, quantity }])[0];
          if (!entry) return s;
          const exists = s.lines.some(
            (l) => l.productId === id && l.variant === variant,
          );
          return {
            lines: exists
              ? s.lines.map((l) =>
                  l.productId === id && l.variant === variant
                    ? { ...l, quantity: Math.min(99, l.quantity + quantity) }
                    : l,
                )
              : [...s.lines, entry],
            notice: `${productById.get(id)!.name} agregado al carrito`,
          };
        }),
      quantity: (id, variant, n) =>
        set((s) => ({
          lines: s.lines.map((l) =>
            l.productId === id && l.variant === variant
              ? { ...l, quantity: Math.max(1, Math.min(99, n)) }
              : l,
          ),
        })),
      remove: (id, variant) =>
        set((s) => ({
          lines: s.lines.filter(
            (l) => !(l.productId === id && l.variant === variant),
          ),
        })),
      favorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((v) => v !== id)
            : [...s.favorites, id],
        })),
      openCart: (cartOpen) => set({ cartOpen }),
      notify: (notice) => set({ notice }),
    }),
    {
      name: "store-cabrera-v1",
      version: 1,
      skipHydration: true,
      partialize: (s) => ({ lines: s.lines, favorites: s.favorites }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<Shop> | undefined;
        return {
          ...current,
          lines: validLines(Array.isArray(saved?.lines) ? saved.lines : []),
          favorites: Array.isArray(saved?.favorites)
            ? saved.favorites.filter((id) => productById.has(id))
            : [],
        };
      },
    },
  ),
);
