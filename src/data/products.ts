export const categories = [
  "Tecnología",
  "Hogar y cocina",
  "Belleza",
  "Moda y accesorios",
  "Juguetes",
  "Novedades",
] as const;
export type Category = (typeof categories)[number];
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  gallery: string[];
  description: string;
  variants: string[];
  isNew: boolean;
  special: boolean;
}
const raw: [string, string, Category, number, string, string[]][] = [
  [
    "audifonos-inalambricos",
    "Audífonos inalámbricos",
    "Tecnología",
    850,
    "Lleva tu música contigo. Diseño ligero para acompañarte en el trabajo, en casa o de camino.",
    ["Negro", "Rojo"],
  ],
  [
    "termo-acero",
    "Taza de aluminio",
    "Hogar y cocina",
    950,
    "Una taza práctica para acompañar tus bebidas favoritas. Capacidad y material por confirmar.",
    ["Negro"],
  ],
  [
    "bolso-casual",
    "Bolso casual negro",
    "Moda y accesorios",
    1250,
    "Un básico versátil para organizar lo que necesitas y completar tu estilo diario.",
    ["Negro"],
  ],
  [
    "perfume-floral",
    "Perfume floral",
    "Belleza",
    1450,
    "Un detalle para tu rutina personal. La fragancia y presentación finales se confirman con la tienda.",
    ["Presentación de muestra"],
  ],
  [
    "reloj-clasico",
    "Reloj clásico",
    "Moda y accesorios",
    1100,
    "Diseño de inspiración clásica para acompañar tus looks cotidianos.",
    ["Modelo de muestra"],
  ],
  [
    "lampara-mesa",
    "Lámpara de mesa",
    "Hogar y cocina",
    750,
    "Una pieza decorativa para darle un nuevo aire a tu rincón favorito.",
    ["Modelo de muestra"],
  ],
  [
    "paleta-sombras",
    "Paleta de sombras",
    "Belleza",
    650,
    "Explora combinaciones y acabados para crear tu propia rutina de maquillaje.",
    ["Paleta de muestra"],
  ],
  [
    "telefono-inteligente",
    "Teléfono inteligente",
    "Tecnología",
    8500,
    "Una muestra de nuestra selección tecnológica. Modelo, capacidad y características por confirmar.",
    ["Modelo de muestra"],
  ],
  [
    "gafas-sol",
    "Gafas de sol negras",
    "Moda y accesorios",
    450,
    "Un accesorio sencillo para completar tu estilo. Especificaciones y protección por confirmar.",
    ["Negro"],
  ],
  [
    "bloques-construccion",
    "Bloques de construcción",
    "Juguetes",
    700,
    "Piezas de colores para imaginar nuevas formas. Edad recomendada y contenido por confirmar.",
    ["Set de muestra"],
  ],
  [
    "polvo-maquillaje",
    "Polvo de maquillaje",
    "Belleza",
    550,
    "Un complemento para tu neceser. Tono y formulación se confirman antes de comprar.",
    ["Tono de muestra"],
  ],
  [
    "silla-decorativa",
    "Silla decorativa",
    "Hogar y cocina",
    3200,
    "Una silueta con personalidad para renovar tus espacios. Medidas y materiales por confirmar.",
    ["Modelo de muestra"],
  ],
  [
    "laptop-portatil",
    "Laptop portátil",
    "Tecnología",
    18900,
    "Tecnología para tus proyectos de cada día. Especificaciones ilustrativas, pendientes de validación.",
    ["Modelo de muestra"],
  ],
  [
    "tenis-rojos",
    "Tenis rojos",
    "Moda y accesorios",
    1800,
    "Un toque de energía para tus combinaciones casuales. Talla y modelo por confirmar.",
    ["38", "39", "40", "41"],
  ],
  [
    "bolso-azul",
    "Bolso azul",
    "Moda y accesorios",
    1350,
    "Color y espacio para tus esenciales. Un detalle que cambia todo tu conjunto.",
    ["Azul"],
  ],
  [
    "labial-rojo",
    "Labial rojo",
    "Belleza",
    350,
    "Un clásico para tu colección de belleza. Tono y acabado por confirmar.",
    ["Rojo"],
  ],
  [
    "tabla-cocina",
    "Tabla de cocina",
    "Hogar y cocina",
    480,
    "Una pieza práctica para preparar y presentar tus recetas favoritas.",
    ["Modelo de muestra"],
  ],
  [
    "carrito-juguete",
    "Carrito de juguete",
    "Juguetes",
    550,
    "Pequeñas aventuras para imaginar. Edad recomendada y materiales por confirmar.",
    ["Rojo"],
  ],
  [
    "camisa-casual",
    "Camisa casual",
    "Moda y accesorios",
    650,
    "Una opción sencilla para vestir a tu manera. Composición y medidas por confirmar.",
    ["S", "M", "L"],
  ],
  [
    "reloj-deportivo",
    "Reloj de correa marrón",
    "Novedades",
    950,
    "Un nuevo estilo para tu día a día. Funciones y materiales por confirmar.",
    ["Modelo de muestra"],
  ],
  [
    "set-utensilios",
    "Espátula de bambú",
    "Hogar y cocina",
    600,
    "Un utensilio práctico para tus recetas. Medidas y materiales sujetos a confirmación.",
    ["Set de muestra"],
  ],
  [
    "mascara-pestanas",
    "Máscara de pestañas",
    "Belleza",
    400,
    "Un esencial de maquillaje para tu rutina. Presentación y formulación por confirmar.",
    ["Negro"],
  ],
  [
    "zapatillas-casuales",
    "Zapatillas casuales",
    "Novedades",
    1600,
    "Comodidad de inspiración urbana para combinar con tus favoritos.",
    ["38", "39", "40"],
  ],
  [
    "cartera-mujer",
    "Cartera de mujer",
    "Moda y accesorios",
    850,
    "Un accesorio para mantener tus esenciales a mano, con un estilo sencillo.",
    ["Modelo de muestra"],
  ],
  [
    "soporte-telefono",
    "Monopie para selfies",
    "Novedades",
    300,
    "Un accesorio para tus fotos y videos. Compatibilidad y medidas por confirmar.",
    ["Modelo de muestra"],
  ],
];
export const products: Product[] = raw.map(
  ([slug, name, category, price, description, variants], i) => ({
    id: slug,
    slug,
    name,
    category,
    price,
    description,
    variants,
    image: `/assets/products/${slug}.webp`,
    gallery: [
      `/assets/products/${slug}.webp`,
      `/assets/products/${slug}-detail.webp`,
    ],
    isNew: i >= 19,
    special: [0, 6, 8, 15, 24].includes(i),
  }),
);
export const productById = new Map(products.map((p) => [p.id, p]));
export const money = (value: number) =>
  new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
    maximumFractionDigits: 0,
  }).format(value);
