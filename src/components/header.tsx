"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  Home,
  LayoutGrid,
  MessageCircle,
} from "lucide-react";
import { categories } from "@/data/products";
import { useShop } from "@/store/shop";
import { Logo } from "./logo";
export function Header({
  dark,
  toggleTheme,
}: {
  dark: boolean;
  toggleTheme: () => void;
}) {
  const [query, setQuery] = useState(""),
    [menu, setMenu] = useState(false);
  const router = useRouter();
  const path = usePathname();
  const count = useShop((s) => s.lines.reduce((n, l) => n + l.quantity, 0)),
    open = useShop((s) => s.openCart);
  function search(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/catalogo?q=${encodeURIComponent(query.trim())}`);
    setMenu(false);
  }
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <MapPin size={13} /> Entregas en Santiago · Envíos a otras
            provincias
          </span>
          <span>Tu selección se coordina por WhatsApp</span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-main">
          <button
            className="icon-button menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            aria-controls="category-nav"
          >
            {menu ? <X /> : <Menu />}
          </button>
          <Logo />
          <form className="search-box" role="search" onSubmit={search}>
            <Search size={20} />
            <input
              aria-label="Buscar productos"
              placeholder="¿Qué estás buscando hoy?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" aria-label="Buscar">
              Buscar
            </button>
          </form>
          <div className="header-actions">
            <button
              className="icon-button theme-toggle"
              onClick={toggleTheme}
              aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
            >
              {dark ? <Sun size={21} /> : <Moon size={21} />}
            </button>
            <Link
              className="icon-button favorite-header"
              href="/catalogo?favoritos=1"
              aria-label="Mis favoritos"
            >
              <Heart size={22} />
            </Link>
            <button
              className="cart-trigger"
              onClick={() => open(true)}
              aria-label={`Abrir carrito, ${count} ${count === 1 ? "artículo" : "artículos"}`}
            >
              <ShoppingBag size={22} />
              <span className="cart-label">Mi carrito</span>
              <span className="cart-count">{count}</span>
            </button>
          </div>
        </div>
        <nav
          id="category-nav"
          aria-label="Categorías"
          className={`wrap category-nav ${menu ? "expanded" : ""}`}
          onClick={() => setMenu(false)}
        >
          <Link
            className={path === "/catalogo" ? "active" : ""}
            href="/catalogo"
          >
            <LayoutGrid size={16} />
            Todo el catálogo
          </Link>
          {categories.map((c) => (
            <Link key={c} href={`/catalogo?categoria=${encodeURIComponent(c)}`}>
              {c}
            </Link>
          ))}
          <Link className="special-nav" href="/catalogo?categoria=Ofertas">
            Selección especial
          </Link>
        </nav>
      </header>
      <nav className="mobile-nav" aria-label="Navegación móvil">
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>
          <Home size={21} />
          Inicio
        </Link>
        <Link
          href="/catalogo"
          aria-current={path === "/catalogo" ? "page" : undefined}
        >
          <LayoutGrid size={21} />
          Catálogo
        </Link>
        <Link href="/catalogo?favoritos=1">
          <Heart size={21} />
          Favoritos
        </Link>
        <button
          onClick={() =>
            useShop
              .getState()
              .notify(
                "Demo: consulta el número +1 849-532-8900. No se enviará un pedido real.",
              )
          }
        >
          <MessageCircle size={21} />
          WhatsApp
        </button>
      </nav>
    </>
  );
}
