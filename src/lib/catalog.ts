import { products, type Product } from "@/data/products";
export type Sort = "recommended" | "low" | "high" | "new";
export const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
export function filterProducts({
  query = "",
  category = "",
  sort = "recommended",
  maxPrice = Infinity,
  favorites,
}: {
  query?: string;
  category?: string;
  sort?: Sort;
  maxPrice?: number;
  favorites?: string[];
}): Product[] {
  const list = products.filter(
    (p) =>
      (!query ||
        normalize(`${p.name} ${p.category}`).includes(normalize(query))) &&
      (!category ||
        category === "Todos" ||
        (category === "Ofertas"
          ? p.special
          : category === "Novedades"
            ? p.isNew
            : p.category === category)) &&
      p.price <= maxPrice &&
      (!favorites || favorites.includes(p.id)),
  );
  return [...list].sort((a, b) =>
    sort === "low"
      ? a.price - b.price
      : sort === "high"
        ? b.price - a.price
        : sort === "new"
          ? Number(b.isNew) - Number(a.isNew)
          : 0,
  );
}
