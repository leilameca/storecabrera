# Store Cabrera — Dynamic Shopping

Demo frontend de una tienda dominicana de artículos variados, construida a partir de la maqueta V2. Inicio comercial, catálogo de 25 productos, detalle, favoritos, carrito persistente y revisión de pedidos por WhatsApp. **Sin backend, pagos ni envío de pedidos reales.**

## Ejecutar

Requiere Node.js 20.9 o superior (verificado con Node 24.21).

```sh
npm ci
npm run dev
```

Abre http://127.0.0.1:3000. Para producción local:

```sh
npm run build
npm start
```

## Arquitectura

- Next.js App Router + TypeScript, páginas prerenderizadas.
- Tailwind CSS 4 y sistema visual propio en `src/app/globals.css`.
- Plus Jakarta Sans alojada localmente, Motion, Lucide y Zustand.
- `/`: campañas, categorías, descubrimientos, selección especial y novedades.
- `/catalogo`: búsqueda sin distinción de tildes, categorías, precio máximo y ordenamiento.
- `/producto/[slug]`: galería, variantes ilustrativas, cantidades y relacionados.
- `src/data/products.ts`: catálogo tipado e independiente de la UI.
- `src/lib/whatsapp.ts`: validación, subtotal y generación del mensaje.
- `src/store/shop.ts`: carrito/favoritos versionados en localStorage.
- `public/assets`: logos originales e imágenes WebP locales.
- `docs/maqueta-v2.html`: referencia original, no página activa de la tienda.
- `docs/project-brief.md`: README recibido en el repositorio.
- `docs/design.md`: auditoría, arquitectura y decisiones de diseño.
- `docs/assets.json`: procedencia de las imágenes.

## Pedidos y modo demostración

Número configurado: **+1 849-532-8900**. El generador prepara un mensaje con producto, variante, cantidad, precio unitario, subtotales, total estimado, destino y observaciones. La pantalla de revisión permite copiarlo.

`DEMO_MODE` está fijado en `true`: no se presenta ningún enlace de envío a WhatsApp. La función de URL queda preparada y probada para una fase comercial posterior. Revisar o copiar no equivale a recibir, pagar o confirmar un pedido. El botón flotante de WhatsApp abre una conversación general con el negocio, sin texto de pedido ni productos ficticios. Las redes del negocio están en el footer: Instagram @online_store_cabrera y TikTok @online.store.cabr, según las capturas proporcionadas.

El carrito y los favoritos persisten en el navegador, sin datos personales enviados a servidores. El modo claro es predeterminado; el tema elegido se guarda localmente. El hero cambia de campaña automáticamente, sin botones de pausa, flechas, puntos ni contadores visibles. Se detiene al pasar el puntero, enfocar el banner o pulsar Escape, y respeta movimiento reducido. Los diálogos usan foco modal nativo, Escape y restitución del foco.

## Pruebas

```sh
npm test
npm run typecheck
npm run build
```

Para pruebas E2E, inicia `npm start` después de compilar y, en otra terminal:

```sh
npm run test:e2e
```

Playwright usa Google Chrome instalado (`channel: chrome`). Si no lo tienes, instala Chrome o adapta el canal a tu entorno. Las capturas y trazas de fallos se generan durante las pruebas; los resultados y límites reales se documentan en `docs/qa.md`.

## Netlify

La configuración reproducible está en `netlify.toml`: Node 24, comando `npm run build` y directorio de publicación `.next`. Netlify detecta Next.js y configura su adaptador automáticamente. La URL pública de esta demo es `https://storecabrera.netlify.app`.

Mientras el Pull Request de la maqueta siga abierto, selecciona `feat/dynamic-shopping` como rama de publicación en Netlify. La rama `main` todavía contiene únicamente el brief original; publicarla en ese estado no sirve la aplicación. Después de revisar y fusionar el PR, se puede cambiar la rama de publicación a `main`.

La carpeta base es la raíz del repositorio (vacía en la configuración de Netlify). Después de corregir la rama, ejecuta un nuevo despliegue y verifica inicio, catálogo, detalle e imágenes antes de compartir el enlace.

## Vercel

Importa el repositorio en Vercel, selecciona el preset Next.js y conserva `npm run build` como comando de compilación. La raíz del proyecto es la raíz del repositorio. No requiere base de datos, claves privadas ni variables obligatorias. Configura `NEXT_PUBLIC_SITE_URL` con el origen de la preview para que los enlaces Open Graph sean absolutos. El proyecto mantiene `noindex,nofollow` y `robots.txt` bloqueado; no genera un sitemap comercial.

## Pendientes antes de una publicación comercial

1. Sustituir inventario y precios ilustrativos por datos aprobados; validar materiales, variantes, fotografías y derechos de uso. Las fotos de DummyJSON son referencias; los dos juguetes usan ilustraciones originales. Algunas imágenes secundarias repiten la principal.
2. Validar con el negocio el número de WhatsApp, las entregas, costos, pagos y condiciones. Desactivar demo solo después de esa validación.
3. Preparar versiones vectoriales oficiales de los logos. Los originales adjuntos se conservan; la marca compacta se usa en el carrito y el favicon es una adaptación SVG sencilla.
4. Aprobar el diseño con el cliente y revisar dispositivos físicos, Safari y Firefox antes del lanzamiento.
5. Configurar el dominio definitivo y posteriormente backend/panel, únicamente cuando se autorice esa fase.

No se muestran reseñas, ventas, descuentos porcentuales ni stock ficticio como datos verificados.
