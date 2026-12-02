"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  MessageCircle,
  Heart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { type Product, money } from "@/data/products";
import { useShop } from "@/store/shop";
import { ProductImage } from "./product-image";
export function ProductDetail({ product: p }: { product: Product }) {
  const [image, setImage] = useState(0),
    [variant, setVariant] = useState(p.variants[0]),
    [quantity, setQuantity] = useState(1);
  const add = useShop((s) => s.add),
    openCart = useShop((s) => s.openCart),
    favorite = useShop((s) => s.favorite),
    saved = useShop((s) => s.favorites.includes(p.id));
  return (
    <>
      <div className="breadcrumb">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href={`/catalogo?categoria=${encodeURIComponent(p.category)}`}>
          {p.category}
        </Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <section className="product-detail">
        <div className="product-gallery">
          <div className="detail-photo">
            <ProductImage
              src={p.gallery[image]}
              alt={`${p.name}, ${image ? "detalle" : "vista principal"}`}
              priority
              sizes="(max-width:800px) 90vw, 650px"
            />
          </div>
          <div className="gallery-thumbnails" aria-label="Galería de producto">
            {p.gallery.map((src, i) => (
              <button
                key={src}
                className={image === i ? "selected" : ""}
                aria-label={`Ver ${i ? "detalle" : "vista principal"} de ${p.name}`}
                aria-pressed={image === i}
                onClick={() => setImage(i)}
              >
                <ProductImage src={src} alt="" sizes="80px" />
              </button>
            ))}
            <span className="muted">
              Imágenes de referencia
              {p.category === "Juguetes" ? " · Ilustración" : ""}
            </span>
          </div>
        </div>
        <div className="detail-info">
          <span className="red-label">{p.category}</span>
          <h1>{p.name}</h1>
          <p className="detail-price">
            {money(p.price)}
            <span>Precio de demostración</span>
          </p>
          <span className="availability">Disponibilidad por confirmar</span>
          <p className="detail-description">{p.description}</p>
          <fieldset className="variants">
            <legend>
              {p.variants.length > 1
                ? "Elige una variante de muestra"
                : "Presentación de muestra"}
            </legend>
            {p.variants.map((v) => (
              <label key={v} className={variant === v ? "selected" : ""}>
                <input
                  type="radio"
                  name="variant"
                  checked={variant === v}
                  onChange={() => setVariant(v)}
                />
                {v}
              </label>
            ))}
          </fieldset>
          <div className="detail-quantity">
            <span>Cantidad</span>
            <div className="quantity">
              <button
                aria-label="Reducir cantidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((n) => n - 1)}
              >
                <Minus size={16} />
              </button>
              <output aria-label="Cantidad seleccionada">{quantity}</output>
              <button
                aria-label="Aumentar cantidad"
                disabled={quantity >= 99}
                onClick={() => setQuantity((n) => n + 1)}
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className={`icon-button ${saved ? "saved" : ""}`}
              aria-label={
                saved ? "Quitar de favoritos" : "Guardar en favoritos"
              }
              aria-pressed={saved}
              onClick={() => favorite(p.id)}
            >
              <Heart fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          <button
            className="button primary full"
            onClick={() => add(p.id, variant, quantity)}
          >
            <ShoppingBag size={19} />
            Agregar al carrito
          </button>
          <button
            className="button outline full"
            onClick={() => {
              add(p.id, variant, quantity);
              openCart(true);
            }}
          >
            <MessageCircle size={20} />
            Preparar pedido por WhatsApp
          </button>
          <div className="product-assurances">
            <p>
              <Truck size={20} />
              <span>
                Entregas en Santiago. Envíos fuera de Santiago.
                <small>Costo y condiciones a coordinar.</small>
              </span>
            </p>
            <p>
              <ShieldCheck size={20} />
              <span>
                Compra con atención personalizada.
                <small>Esta demo permite revisar el pedido sin enviarlo.</small>
              </span>
            </p>
          </div>
          <details>
            <summary>Sobre esta demostración</summary>
            <p>
              El producto, su precio, las fotografías y las variantes son
              ilustrativos. No representan una oferta comercial ni inventario
              confirmado. Algunas imágenes secundarias repiten la vista
              principal.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
