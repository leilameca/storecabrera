import { test } from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products";
import { filterProducts } from "../src/lib/catalog";
import {
  orderMessage,
  subtotal,
  validLines,
  whatsappUrl,
  DEMO_MODE,
} from "../src/lib/whatsapp";
import { useShop } from "../src/store/shop";
test("catalog has 25 unique semantic product routes", () => {
  assert.equal(products.length, 25);
  assert.equal(new Set(products.map((p) => p.slug)).size, 25);
});
test("search ignores accents, category and price combine, sorting is numeric", () => {
  assert.equal(filterProducts({ query: "audifonos" }).length, 1);
  const result = filterProducts({
    category: "Belleza",
    maxPrice: 700,
    sort: "high",
  });
  assert.ok(result.length > 0);
  assert.ok(result.every((p) => p.category === "Belleza" && p.price <= 700));
  assert.deepEqual(
    result.map((p) => p.price),
    result.map((p) => p.price).toSorted((a, b) => b - a),
  );
  assert.equal(filterProducts({ query: "inexistente" }).length, 0);
});
test("message includes variants, unit and line prices, totals, delivery and notes", () => {
  const p = products[0];
  const lines = [{ productId: p.id, variant: p.variants[0], quantity: 2 }];
  const message = orderMessage(lines, "Otra provincia", "Llamar antes");
  assert.equal(subtotal(lines), 1700);
  for (const text of [
    "2 ×",
    "Precio unitario",
    "Subtotal",
    "Total estimado",
    "Otra provincia",
    "Llamar antes",
    "disponibilidad",
    "costo de envío",
    "DEMOSTRACIÓN",
  ])
    assert.ok(message.includes(text), text);
  assert.equal(new URL(whatsappUrl(message)).searchParams.get("text"), message);
  assert.ok(DEMO_MODE);
});
test("invalid cart entries cannot affect an order", () => {
  assert.deepEqual(
    validLines([
      { productId: "missing", variant: "x", quantity: 2 },
      {
        productId: products[0].id,
        variant: products[0].variants[0],
        quantity: -1,
      },
    ]),
    [],
  );
  assert.throws(() => orderMessage([], "", ""));
});
test("cart merges same variants and separates different variants, clamps and removes", () => {
  useShop.setState({ lines: [] });
  const p = products[0];
  useShop.getState().add(p.id, "Negro", 2);
  useShop.getState().add(p.id, "Negro", 1);
  useShop.getState().add(p.id, "Rojo", 1);
  assert.equal(useShop.getState().lines.length, 2);
  assert.equal(useShop.getState().lines[0].quantity, 3);
  useShop.getState().quantity(p.id, "Negro", 200);
  assert.equal(useShop.getState().lines[0].quantity, 99);
  useShop.getState().remove(p.id, "Negro");
  assert.equal(useShop.getState().lines.length, 1);
  useShop.setState({ lines: [] });
});
