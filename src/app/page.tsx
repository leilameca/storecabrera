import Link from "next/link";
import { Truck, MessageCircle, Heart } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { categories, products } from "@/data/products";
const categoryProducts = [0, 1, 3, 2, 9, 19];
function SectionHeading({
  title,
  text,
  href,
  label = "Ver todos",
}: {
  title: string;
  text?: string;
  href: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {text ? <p>{text}</p> : null}
      </div>
      <Link className="section-link" href={href}>
        {label}
      </Link>
    </div>
  );
}
export default function Home() {
  return (
    <main id="main" className="wrap">
      <div className="demo-banner">
        <span>Estás explorando una demo</span> Productos y precios ilustrativos.
        Sin pedidos reales.
      </div>
      <Hero />
      <section className="home-section categories-section">
        <SectionHeading
          title="¿Qué te gustaría descubrir?"
          href="/catalogo"
          label="Explorar categorías"
        />
        <div className="category-grid">
          {categories.map((c, i) => (
            <Link
              key={c}
              className="category-card"
              href={`/catalogo?categoria=${encodeURIComponent(c)}`}
            >
              <div className="category-bubble">
                <ProductImage
                  src={products[categoryProducts[i]].image}
                  alt=""
                  sizes="180px"
                />
              </div>
              <h3>{c}</h3>
            </Link>
          ))}
        </div>
      </section>
      <div className="benefits">
        <span>
          <Truck size={23} />
          <span>
            De Santiago para ti<small>Entregas y envíos a coordinar</small>
          </span>
        </span>
        <span>
          <MessageCircle size={23} />
          <span>
            Lo hacemos fácil<small>Prepara tu pedido por WhatsApp</small>
          </span>
        </span>
        <span>
          <Heart size={23} />
          <span>
            Algo para cada día<small>Tus favoritos en un solo lugar</small>
          </span>
        </span>
      </div>
      <section className="home-section">
        <SectionHeading
          title="Tu próximo favorito está aquí"
          text="Una selección para inspirar tu día."
          href="/catalogo"
        />
        <div className="quick-links">
          <Link href="/catalogo?categoria=Ofertas">Selección especial</Link>
          <Link href="/catalogo?categoria=Novedades">Recién llegados</Link>
          <Link href="/catalogo?q=hogar">Para tu hogar</Link>
          <Link href="/catalogo?favoritos=1">Mis favoritos</Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="editorial-grid" aria-label="Colecciones para ti">
        <Link
          href="/catalogo?categoria=Belleza"
          className="editorial beauty-editorial"
        >
          <div>
            <span>Pequeños gustos</span>
            <h2>
              Tu rutina,
              <br />a tu manera.
            </h2>
            <span className="tile-link">Explorar belleza</span>
          </div>
          <div className="editorial-image">
            <ProductImage
              src={products[3].image}
              alt="Perfume floral"
              sizes="350px"
            />
          </div>
        </Link>
        <Link
          href="/catalogo?categoria=Moda%20y%20accesorios"
          className="editorial style-editorial"
        >
          <div>
            <span>Detalles que suman</span>
            <h2>
              Ese toque
              <br />
              tan tuyo.
            </h2>
            <span className="tile-link">Descubrir accesorios</span>
          </div>
          <div className="editorial-image">
            <ProductImage
              src={products[2].image}
              alt="Bolso negro"
              sizes="350px"
            />
          </div>
        </Link>
      </section>
      <section className="home-section">
        <SectionHeading
          title="Pequeños precios, grandes hallazgos"
          text="Ideas de muestra por RD$850 o menos."
          href="/catalogo?categoria=Ofertas"
          label="Ver selección especial"
        />
        <div className="product-grid">
          {products
            .filter((p) => p.special)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
      <section className="novelty-banner">
        <div>
          <span>Siempre hay algo por descubrir</span>
          <h2>
            Lo nuevo ya tiene
            <br />
            su lugar aquí.
          </h2>
          <p>Dale una mirada a nuestros últimos descubrimientos.</p>
          <Link className="button white" href="/catalogo?categoria=Novedades">
            Ver novedades
          </Link>
        </div>
        <div className="novelty-image">
          <ProductImage
            src={products[22].image}
            alt="Zapatillas casuales"
            sizes="450px"
          />
        </div>
      </section>
      <section className="home-section">
        <SectionHeading
          title="Acaban de llegar a la demo"
          href="/catalogo?categoria=Novedades"
          label="Todas las novedades"
        />
        <div className="product-grid">
          {products
            .filter((p) => p.isNew)
            .slice(0, 5)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </main>
  );
}
