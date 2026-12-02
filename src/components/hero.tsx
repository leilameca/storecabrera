"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { products } from "@/data/products";
import { ProductImage } from "./product-image";
const slides = [
  {
    title: (
      <>
        De todo.
        <br />
        Para todos.
      </>
    ),
    text: "Pequeños gustos, grandes descubrimientos. Encuentra eso que va contigo.",
    label: "Descubre tus favoritos",
    product: 0,
    category: "Tecnología",
  },
  {
    title: (
      <>
        Tu estilo.
        <br />
        Tu elección.
      </>
    ),
    text: "Esos detalles que hacen tu día un poquito más tuyo.",
    label: "Detalles que suman",
    product: 2,
    category: "Moda y accesorios",
  },
  {
    title: (
      <>
        Más ideas.
        <br />
        Más hogar.
      </>
    ),
    text: "Renueva tus espacios con algo práctico, bonito y muy tú.",
    label: "Tu espacio, a tu manera",
    product: 5,
    category: "Hogar y cocina",
  },
];
export function Hero() {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const s = slides[index];
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, reduced]);
  useEffect(() => {
    const stop = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPaused(true);
    };
    window.addEventListener("keydown", stop);
    return () => window.removeEventListener("keydown", stop);
  }, []);
  return (
    <section className="hero-layout" aria-label="Colecciones destacadas">
      <div
        className="main-hero"
        role="region"
        aria-label="Campañas destacadas"
        aria-describedby="campaign-help"
        aria-roledescription="carrusel"
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onFocusCapture={() => setPaused(true)}
      >
        <p id="campaign-help" className="sr-only">
          Las campañas cambian automáticamente. Para detenerlas, pasa el cursor,
          enfoca el banner o pulsa Escape.
        </p>
        <div className="hero-ring" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="hero-copy"
            key={index}
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <span className="hero-kicker">{s.label}</span>
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <Link
              className="button white"
              href={`/catalogo?categoria=${encodeURIComponent(s.category)}`}
            >
              Explorar ahora
            </Link>
          </motion.div>
        </AnimatePresence>
        <div className="hero-product">
          <ProductImage
            src={products[s.product].image}
            alt={products[s.product].name}
            priority
            sizes="(max-width:600px) 45vw, 400px"
          />
        </div>
      </div>
      <div className="hero-side">
        <Link
          href="/catalogo?categoria=Hogar%20y%20cocina"
          className="promo-tile home-tile"
        >
          <span>Renueva tu espacio</span>
          <h2>
            Ideas para
            <br />
            sentirte en casa.
          </h2>
          <span className="tile-link">Explorar hogar</span>
          <div className="tile-image">
            <ProductImage
              src={products[5].image}
              alt="Lámpara decorativa"
              sizes="220px"
            />
          </div>
        </Link>
        <Link
          href="/catalogo?categoria=Tecnolog%C3%ADa"
          className="promo-tile tech-tile"
        >
          <span>Conecta con lo nuevo</span>
          <h2>
            Tech que
            <br />
            te encanta.
          </h2>
          <span className="tile-link">Descubrir tecnología</span>
          <div className="tile-image">
            <ProductImage
              src="/assets/products/telefono-inteligente.webp"
              alt="Teléfono inteligente"
              sizes="220px"
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
