import { productById, money } from "@/data/products";
export const WHATSAPP_NUMBER = "18495328900";
// Intentionally fixed: a demo cannot open the real business checkout.
export const DEMO_MODE = true;
export interface CartLine {
  productId: string;
  variant: string;
  quantity: number;
}
export function validLines(lines: CartLine[]): CartLine[] {
  return lines.filter((l) => {
    if (!l || typeof l !== "object") return false;
    const p = productById.get(l.productId);
    return (
      p &&
      p.variants.includes(l.variant) &&
      Number.isInteger(l.quantity) &&
      l.quantity > 0 &&
      l.quantity <= 99
    );
  });
}
export function subtotal(lines: CartLine[]) {
  return validLines(lines).reduce(
    (sum, l) => sum + productById.get(l.productId)!.price * l.quantity,
    0,
  );
}
export function orderMessage(
  lines: CartLine[],
  destination: string,
  notes: string,
) {
  const valid = validLines(lines);
  if (!valid.length)
    throw new Error("Agrega productos antes de preparar el pedido.");
  return [
    "Hola, Store Cabrera. Quiero consultar este pedido (DEMOSTRACIÓN):",
    "",
    ...valid.map((l) => {
      const p = productById.get(l.productId)!;
      return `${l.quantity} × ${p.name} (${l.variant})\nPrecio unitario: ${money(p.price)} · Subtotal: ${money(p.price * l.quantity)}`;
    }),
    "",
    `Total estimado: ${money(subtotal(valid))}`,
    `Destino de entrega: ${destination.trim() || "Por coordinar"}`,
    `Observaciones: ${notes.trim() || "Sin observaciones"}`,
    "Entregas en Santiago. Envíos fuera de Santiago.",
    "¿Podrían confirmar disponibilidad, costo de envío y forma de pago?",
    "Este resumen no confirma una compra ni incluye el costo de envío.",
  ].join("\n");
}
export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
