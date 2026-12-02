import fs from "node:fs/promises";
import sharp from "sharp";
const all = await fetch("https://dummyjson.com/products?limit=0").then((r) =>
  r.json(),
);
const mapping = [
  ["audifonos-inalambricos", "Beats Flex"],
  ["termo-acero", "Black Aluminium Cup"],
  ["bolso-casual", "Women Handbag Black"],
  ["perfume-floral", "Dior J'adore"],
  ["reloj-clasico", "Longines Master"],
  ["lampara-mesa", "Table Lamp"],
  ["paleta-sombras", "Eyeshadow Palette"],
  ["telefono-inteligente", "iPhone 13 Pro"],
  ["gafas-sol", "Black Sun Glasses"],
  ["polvo-maquillaje", "Powder Canister"],
  ["silla-decorativa", "Knoll Saarinen"],
  ["laptop-portatil", "Apple MacBook Pro"],
  ["tenis-rojos", "Nike Air Jordan"],
  ["bolso-azul", "Blue Women"],
  ["labial-rojo", "Red Lipstick"],
  ["tabla-cocina", "Chopping Board"],
  ["camisa-casual", "Man Plaid Shirt"],
  ["reloj-deportivo", "Brown Leather Belt Watch"],
  ["set-utensilios", "Bamboo Spatula"],
  ["mascara-pestanas", "Essence Mascara"],
  ["zapatillas-casuales", "Puma Future"],
  ["cartera-mujer", "Heshe Women"],
  ["soporte-telefono", "Selfie Stick"],
];
const credits = [];
await Promise.all(
  mapping.map(async ([slug, term]) => {
    const product = all.products.find((p) =>
      p.title.toLowerCase().includes(term.toLowerCase()),
    );
    if (!product) throw Error("No matching asset: " + term);
    const urls = [product.images[0], product.images[1] || product.images[0]];
    for (let i = 0; i < 2; i++) {
      const res = await fetch(urls[i]);
      if (!res.ok) throw Error(urls[i]);
      await sharp(Buffer.from(await res.arrayBuffer()))
        .resize(900, 900, { fit: "contain", background: "#ffffff" })
        .webp({ quality: 85 })
        .toFile(`public/assets/products/${slug}${i ? "-detail" : ""}.webp`);
    }
    credits.push({ slug, title: product.title, source: urls });
  }),
);
// Original simple toy illustrations, clearly identified as such in the catalog.
const toys = {
  "bloques-construccion":
    '<g stroke="#b0001b" stroke-width="2"><path fill="#e60023" d="M150 400l220-70 180 70-220 75z"/><path fill="#bc001c" d="M150 400v130l180 80V475z"/><path fill="#ed2442" d="M330 475l220-75v130l-220 80z"/><path fill="#f0f0f0" stroke="#ccc" d="M250 245l210-65 120 65-210 70zM250 245v110l120 60V315zM370 315l210-70v110l-210 60z"/><ellipse fill="#ff5066" cx="238" cy="405" rx="35" ry="18"/><ellipse fill="#ff5066" cx="360" cy="369" rx="35" ry="18"/><ellipse fill="#ff5066" cx="452" cy="408" rx="35" ry="18"/></g>',
  "carrito-juguete":
    '<ellipse cx="400" cy="570" rx="250" ry="20" fill="#eee"/><path d="M160 420l60-30 80-115h195l100 115 60 20v120H160z" fill="#e60023"/><path d="M320 300h70v95H253zM410 300h70l78 95H410z" fill="#ddd"/><rect x="190" y="445" width="40" height="20" rx="8" fill="white"/><circle cx="280" cy="520" r="60" fill="#111"/><circle cx="540" cy="520" r="60" fill="#111"/><circle cx="280" cy="520" r="28" fill="white"/><circle cx="540" cy="520" r="28" fill="white"/>',
};
for (const [slug, shapes] of Object.entries(toys)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="white"/>${shapes}</svg>`;
  for (const suffix of ["", "-detail"])
    await sharp(Buffer.from(svg))
      .webp({ quality: 90 })
      .toFile(`public/assets/products/${slug}${suffix}.webp`);
}
await fs.writeFile(
  "docs/assets.json",
  JSON.stringify(
    {
      notice:
        "Fotografías de catálogo de muestra de DummyJSON, no representan inventario real. Verificar derechos y sustituir por fotos comerciales antes de producción. Juguetes: ilustraciones originales SVG; algunas vistas secundarias repiten la fotografía principal.",
      products: credits,
    },
    null,
    2,
  ),
);
console.log(`Prepared ${mapping.length + 2} local product sets.`);
