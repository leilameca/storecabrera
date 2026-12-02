"use client";
import Link from "next/link";
import { Heart, Plus, Check } from "lucide-react";
import { useState } from "react";
import { type Product, money } from "@/data/products";
import { useShop } from "@/store/shop";
import { ProductImage } from "./product-image";
export function ProductCard({ product: p }: { product: Product }) {
  const add = useShop((s) => s.add),
    favorite = useShop((s) => s.favorite),
    saved = useShop((s) => s.favorites.includes(p.id));
  const [added, setAdded] = useState(false);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link href={`/producto/${p.slug}`} aria-label={`Ver ${p.name}`}>
          <ProductImage src={p.image} alt={p.name} />
        </Link>
        {p.isNew ? (
          <span className="product-tag">Nuevo en la demo</span>
        ) : p.special ? (
          <span className="product-tag">Selección especial</span>
        ) : null}
        <button
          className={`favorite icon-button ${saved ? "saved" : ""}`}
          aria-label={`${saved ? "Quitar" : "Guardar"} ${p.name} en favoritos`}
          aria-pressed={saved}
          onClick={() => favorite(p.id)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <span className="muted product-category">{p.category}</span>
        <h3>
          <Link href={`/producto/${p.slug}`}>{p.name}</Link>
        </h3>
        <div className="product-bottom">
          <div>
            <strong>{money(p.price)}</strong>
            <span className="demo-price">Precio demo</span>
          </div>
          <button
            className={`add-round ${added ? "added" : ""}`}
            aria-label={`Agregar ${p.name} al carrito`}
            onClick={() => {
              add(p.id, p.variants[0]);
              setAdded(true);
              setTimeout(() => setAdded(false), 1800);
            }}
          >
            {added ? <Check size={21} /> : <Plus size={21} />}
          </button>
        </div>
      </div>
    </article>
  );
}
