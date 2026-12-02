"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  X,
  Minus,
  Plus,
  Trash2,
  Clipboard,
  Check,
  ShieldCheck,
} from "lucide-react";
import { useShop } from "@/store/shop";
import { productById, money } from "@/data/products";
import { orderMessage, subtotal, DEMO_MODE, whatsappUrl } from "@/lib/whatsapp";
import { ProductImage } from "./product-image";
import { Logo } from "./logo";
export function Cart() {
  const dialog = useRef<HTMLDialogElement>(null),
    open = useShop((s) => s.cartOpen),
    setOpen = useShop((s) => s.openCart),
    lines = useShop((s) => s.lines),
    quantity = useShop((s) => s.quantity),
    remove = useShop((s) => s.remove);
  const [stage, setStage] = useState<"cart" | "review">("cart"),
    [destination, setDestination] = useState("Santiago"),
    [notes, setNotes] = useState(""),
    [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (open) {
      setStage("cart");
      setCopied(false);
      dialog.current?.showModal();
      const old = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = old;
        dialog.current?.close();
      };
    }
    dialog.current?.close();
  }, [open]);
  const total = subtotal(lines);
  const message = lines.length ? orderMessage(lines, destination, notes) : "";
  return (
    <dialog
      ref={dialog}
      className="cart-dialog"
      onCancel={() => setOpen(false)}
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === dialog.current) setOpen(false);
      }}
      aria-labelledby="cart-title"
    >
      <motion.div
        className="cart-panel"
        initial={false}
        animate={{ x: open ? 0 : 30, opacity: open ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.24 }}
      >
        <div className="drawer-heading">
          <div>
            <span className="muted">
              {stage === "cart" ? "Tu selección" : "Último vistazo"} ·{" "}
              {stage === "cart" ? "Paso 1" : "Paso 2"} de 2
            </span>
            <h2 id="cart-title">
              {stage === "cart" ? "Mi carrito" : "Revisa tu pedido"}
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar carrito"
          >
            <X />
          </button>
        </div>
        {!lines.length ? (
          <div className="empty-state cart-empty">
            <Logo compact />
            <h3>Aquí empieza tu selección</h3>
            <p>Agrega algo que te guste y revísalo cuando quieras.</p>
            <Link
              className="button primary"
              href="/catalogo"
              onClick={() => setOpen(false)}
            >
              Descubrir productos
            </Link>
          </div>
        ) : stage === "cart" ? (
          <>
            <div className="cart-scroll">
              {lines.map((l) => {
                const p = productById.get(l.productId)!;
                return (
                  <article
                    key={`${l.productId}-${l.variant}`}
                    className="cart-line"
                  >
                    <Link
                      href={`/producto/${p.slug}`}
                      className="cart-photo"
                      onClick={() => setOpen(false)}
                    >
                      <ProductImage src={p.image} alt={p.name} sizes="80px" />
                    </Link>
                    <div className="cart-line-info">
                      <Link
                        href={`/producto/${p.slug}`}
                        onClick={() => setOpen(false)}
                      >
                        {p.name}
                      </Link>
                      <span className="muted">
                        {l.variant} · {money(p.price)} c/u
                      </span>
                      <div className="quantity">
                        <button
                          disabled={l.quantity <= 1}
                          aria-label={`Reducir cantidad de ${p.name}`}
                          onClick={() =>
                            quantity(p.id, l.variant, l.quantity - 1)
                          }
                        >
                          <Minus size={15} />
                        </button>
                        <output aria-label={`Cantidad de ${p.name}`}>
                          {l.quantity}
                        </output>
                        <button
                          disabled={l.quantity >= 99}
                          aria-label={`Aumentar cantidad de ${p.name}`}
                          onClick={() =>
                            quantity(p.id, l.variant, l.quantity + 1)
                          }
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                    <div className="cart-line-end">
                      <strong>{money(p.price * l.quantity)}</strong>
                      <button
                        className="icon-button"
                        aria-label={`Eliminar ${p.name}`}
                        onClick={() => remove(p.id, l.variant)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                );
              })}
              <div className="delivery-form">
                <label htmlFor="destination">Destino de entrega</label>
                <select
                  id="destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option>Santiago</option>
                  <option>Otra provincia</option>
                  <option>Retiro a coordinar</option>
                </select>
                <label htmlFor="notes">
                  Observaciones <span className="muted">(opcional)</span>
                </label>
                <textarea
                  id="notes"
                  maxLength={500}
                  placeholder="Cuéntanos si necesitas algún detalle especial…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
            <div className="cart-summary">
              <p>
                <span>Subtotal estimado</span>
                <strong>{money(total)}</strong>
              </p>
              <span className="muted">
                Precios demo. Envío y disponibilidad por confirmar.
              </span>
              <button
                className="button primary full"
                onClick={() => setStage("review")}
              >
                Revisar pedido por WhatsApp
              </button>
              <button className="text-button" onClick={() => setOpen(false)}>
                Seguir explorando
              </button>
            </div>
          </>
        ) : (
          <div className="cart-scroll review">
            <div className="demo-callout">
              <ShieldCheck size={24} />
              <div>
                <strong>Estás en modo demostración</strong>
                <p>
                  Puedes revisar y copiar el mensaje. No se enviará al negocio.
                </p>
              </div>
            </div>
            <label htmlFor="order-message">Mensaje de tu selección</label>
            <textarea
              id="order-message"
              className="order-message"
              readOnly
              value={message}
            />
            <button
              className="button primary full"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopied(true);
                } catch {
                  const el = document.getElementById(
                    "order-message",
                  ) as HTMLTextAreaElement;
                  el.select();
                  useShop
                    .getState()
                    .notify("Selecciona y copia el mensaje de pedido.");
                }
              }}
            >
              {copied ? <Check size={18} /> : <Clipboard size={18} />}{" "}
              {copied ? "Mensaje copiado" : "Copiar mensaje de demostración"}
            </button>
            {!DEMO_MODE ? (
              <a
                className="button primary full"
                href={whatsappUrl(message)}
                target="_blank"
                rel="noreferrer"
              >
                Continuar a WhatsApp
              </a>
            ) : null}
            <button
              className="text-button"
              onClick={() => {
                setStage("cart");
                setCopied(false);
              }}
            >
              Editar mi selección
            </button>
            <p className="muted">
              Revisar o copiar este resumen no confirma un pedido, un pago ni la
              disponibilidad.
            </p>
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
