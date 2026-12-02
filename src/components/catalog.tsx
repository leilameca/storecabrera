"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Search, SlidersHorizontal, X, Heart } from "lucide-react";
import { categories } from "@/data/products";
import { filterProducts, type Sort } from "@/lib/catalog";
import { useShop } from "@/store/shop";
import { ProductCard } from "./product-card";
export function Catalog() {
  const params = useSearchParams();
  return (
    <CatalogResults
      key={params.toString()}
      initialQuery={params.get("q") || ""}
      initialCategory={params.get("categoria") || ""}
      onlyFavorites={params.get("favoritos") === "1"}
    />
  );
}
function CatalogResults({
  initialQuery,
  initialCategory,
  onlyFavorites,
}: {
  initialQuery: string;
  initialCategory: string;
  onlyFavorites: boolean;
}) {
  const [query, setQuery] = useState(initialQuery),
    [category, setCategory] = useState(initialCategory),
    [sort, setSort] = useState<Sort>("recommended"),
    [max, setMax] = useState(""),
    favorites = useShop((s) => s.favorites);
  const deferred = useDeferredValue(query);
  const list = filterProducts({
    query: deferred,
    category,
    sort,
    maxPrice: max ? Number(max) : Infinity,
    favorites: onlyFavorites ? favorites : undefined,
  });
  return (
    <main id="main" className="wrap catalog-page">
      <div className="breadcrumb">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <span>{onlyFavorites ? "Mis favoritos" : "Catálogo"}</span>
      </div>
      <div className="catalog-intro">
        <div>
          <span className="red-label">A tu gusto, a tu manera</span>
          <h1>
            {onlyFavorites
              ? "Tus favoritos, juntos."
              : "Encuentra tu próximo favorito."}
          </h1>
          <p>Explora, elige y prepara tu selección con calma.</p>
        </div>
        <span className="demo-pill">Catálogo de demostración</span>
      </div>
      <div className="catalog-layout">
        <aside className="catalog-sidebar" aria-label="Filtros del catálogo">
          <h2>
            <SlidersHorizontal size={19} />
            Filtros
          </h2>
          <fieldset>
            <legend>Categoría</legend>
            {["", ...categories, "Ofertas"].map((c) => (
              <label key={c} className="radio-label">
                <input
                  type="radio"
                  name="category"
                  value={c}
                  checked={category === c}
                  onChange={() => setCategory(c)}
                />
                {c === "Ofertas"
                  ? "Selección especial"
                  : c || "Todos los productos"}
              </label>
            ))}
          </fieldset>
          <label className="filter-price" htmlFor="max-price">
            Precio máximo
          </label>
          <select
            id="max-price"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          >
            <option value="">Cualquier precio</option>
            <option value="500">Hasta RD$500</option>
            <option value="1000">Hasta RD$1,000</option>
            <option value="2000">Hasta RD$2,000</option>
            <option value="10000">Hasta RD$10,000</option>
          </select>
          <button
            className="text-button"
            onClick={() => {
              setCategory("");
              setQuery("");
              setMax("");
              setSort("recommended");
            }}
          >
            <X size={15} />
            Limpiar filtros
          </button>
        </aside>
        <section className="catalog-content" aria-label="Productos">
          <div className="catalog-search">
            <Search size={20} />
            <input
              aria-label="Buscar en el catálogo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca algo que te guste…"
            />
            {query ? (
              <button
                className="icon-button"
                aria-label="Borrar búsqueda"
                onClick={() => setQuery("")}
              >
                <X size={18} />
              </button>
            ) : null}
          </div>
          <div className="results-toolbar">
            <p role="status">
              {list.length} {list.length === 1 ? "producto" : "productos"}
              {category
                ? ` · ${category === "Ofertas" ? "Selección especial" : category}`
                : ""}
            </p>
            <label>
              Ordenar por{" "}
              <select
                aria-label="Ordenar productos"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
              >
                <option value="recommended">Selección de la tienda</option>
                <option value="low">Precio: menor a mayor</option>
                <option value="high">Precio: mayor a menor</option>
                <option value="new">Novedades primero</option>
              </select>
            </label>
          </div>
          {list.length ? (
            <div className="product-grid catalog-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              {onlyFavorites ? <Heart size={42} /> : <Search size={42} />}
              <h2>
                {onlyFavorites
                  ? "Guarda lo que te gusta"
                  : "No encontramos esa combinación"}
              </h2>
              <p>
                {onlyFavorites
                  ? "Toca el corazón de un producto para encontrarlo aquí."
                  : "Prueba otra búsqueda o limpia los filtros."}
              </p>
              <button
                className="button primary"
                onClick={() => {
                  setQuery("");
                  setCategory("");
                  setMax("");
                }}
              >
                Limpiar filtros
              </button>
              {onlyFavorites ? (
                <Link href="/catalogo" className="text-button">
                  Explorar productos
                </Link>
              ) : null}
            </div>
          )}
          <p className="catalog-disclaimer">
            Productos y precios ilustrativos. La selección especial no implica
            un descuento verificado.
          </p>
        </section>
      </div>
    </main>
  );
}
