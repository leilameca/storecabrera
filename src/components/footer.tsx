import Link from "next/link";
import { MessageCircle, MapPin, Truck, ShoppingBag } from "lucide-react";
import { Logo } from "./logo";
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
