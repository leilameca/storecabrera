import Link from "next/link";
import {
  MessageCircle,
  MapPin,
  Truck,
  ShoppingBag,
  Music2,
} from "lucide-react";
import { Logo } from "./logo";
import { businessLinks } from "@/data/business";
export function Footer() {
  return (
    <>
      <section className="contact-strip wrap">
        <div className="contact-icon">
          <MessageCircle size={36} />
        </div>
        <div>
          <h2>¿Encontraste tu próximo favorito?</h2>
          <p>Prepara tu selección. Nosotros te ayudamos con los detalles.</p>
        </div>
        <Link className="button primary" href="/catalogo">
          Explorar el catálogo
        </Link>
      </section>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Logo />
            <p>
              De todo. Para todos.
              <br />
              Tu próximo descubrimiento está aquí.
            </p>
            <span className="footer-location">
              <MapPin size={16} />
              Santiago, República Dominicana
            </span>
            <nav
              className="social-links"
              aria-label="Redes sociales de Store Cabrera"
            >
              <a
                href={businessLinks.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${businessLinks.instagram.handle} (abre una pestaña nueva)`}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>
                  Instagram<small>{businessLinks.instagram.handle}</small>
                </span>
              </a>
              <a
                href={businessLinks.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${businessLinks.tiktok.handle} (abre una pestaña nueva)`}
              >
                <Music2 size={20} />
                <span>
                  TikTok<small>{businessLinks.tiktok.handle}</small>
                </span>
              </a>
            </nav>
          </div>
          <div>
            <h3>Descubre</h3>
            <Link href="/catalogo">Todos los productos</Link>
            <Link href="/catalogo?categoria=Novedades">Novedades</Link>
            <Link href="/catalogo?categoria=Ofertas">Selección especial</Link>
            <Link href="/catalogo?favoritos=1">Mis favoritos</Link>
          </div>
          <div>
            <h3>Así de fácil</h3>
            <p>
              <ShoppingBag size={17} /> Elige tus favoritos
            </p>
            <p>
              <MessageCircle size={17} /> Revisa tu pedido
            </p>
            <p>
              <Truck size={17} /> Coordina tu entrega
            </p>
          </div>
          <div>
            <h3>Hablemos</h3>
            <p>WhatsApp del negocio</p>
            <strong>+1 849-532-8900</strong>
            <p>
              Entregas en Santiago.
              <br />
              Envíos fuera de Santiago.
            </p>
            <span>Envío y disponibilidad por confirmar.</span>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Store Cabrera</span>
          <span>
            Demo de presentación · Productos y precios ilustrativos · Sin
            pedidos reales
          </span>
        </div>
      </footer>
    </>
  );
}
