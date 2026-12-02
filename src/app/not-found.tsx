import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="wrap empty-state">
      <h1>Ese descubrimiento no está aquí.</h1>
      <p>Encuentra algo más en nuestro catálogo de muestra.</p>
      <Link className="button primary" href="/catalogo">
        Explorar catálogo
      </Link>
    </main>
  );
}
