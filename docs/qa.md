# Verificación — 2 de diciembre de 2026

## Resultado

- `npm run build`: aprobado con Next.js 16.4.6. Inicio y catálogo estáticos, 25 páginas de producto prerenderizadas y robots de demo.
- `npm run typecheck`: aprobado, TypeScript estricto.
- `npm test`: 5 pruebas aprobadas: catálogo, filtros/búsqueda sin tildes/ordenamiento, mensaje y totales, entradas inválidas y acciones del carrito con variantes.
- `npm run test:e2e`: 8 pruebas aprobadas en Chrome; 4 escenarios en escritorio (1440 × 1000) y 4 en móvil emulado (390 × 844).
- 25 rutas de producto responden 200 y una ruta inexistente responde 404.
- Inicio, catálogo y producto sin desbordamiento horizontal en anchos adicionales de 320 y 768 px.
- Imágenes del inicio cargadas y capturas revisadas en escritorio y móvil. 50 recursos WebP locales para las 25 fichas.
- Flujo verificado: búsqueda → detalle → variante roja → cantidad 2 → agregar → recargar → carrito persistente → destino y observaciones → mensaje previo. El total probado para dos audífonos es RD$1,700.
- Favoritos persistentes, precio ascendente, estados vacíos, campañas automáticas sin controles visibles y detención mediante Escape verificados.
- Tema claro/oscuro y persistencia del tema verificados.
- Diálogo con foco contenido, Escape y cierre verificados. Revisión de pedido accesible y ausencia de enlace a `wa.me` en demo.
- Axe: sin infracciones WCAG A/AA detectadas en inicio y detalle, catálogo oscuro, carrito y revisión del pedido en los dos tamaños principales. Esto no sustituye una auditoría manual completa.
- Sin excepciones JavaScript detectadas durante el flujo de compra comprobado.
- Instalación de dependencias: auditoría npm reportó 0 vulnerabilidades.

## Correcciones derivadas de QA

- Se corrigió el ancho intrínseco del fieldset que ensanchaba el catálogo móvil.
- Se mejoró la legibilidad móvil de nombres, precios y formularios.
- Se ajustó el contraste del texto de acento en modo oscuro, manteniendo el rojo en bordes, botones y decoración.
- Las pruebas de contraste del drawer esperan a que termine su transición, para analizar el estado estable.
- Se revisaron nombres de productos para que correspondan a sus fotografías (taza, espátula y monopie).

## Límites y pendientes reales

- Chrome local y emulación móvil; no se probaron dispositivos físicos, Safari ni Firefox.
- No hay medición de Core Web Vitals en producción ni se atribuye una puntuación Lighthouse al sitio. Se usan imágenes locales optimizadas, fuentes locales y páginas prerenderizadas.
- Las fotos y marcas visibles son referencias de DummyJSON. Los juguetes son ilustraciones originales. Hay vistas secundarias que repiten la fotografía principal; sustituir con una galería comercial aprobada.
- Inventario, precios, variantes, derechos de fotografías, condiciones de entrega y número de contacto requieren validación comercial.
- La función de copiar incluye recuperación mediante selección manual si el navegador bloquea el portapapeles. El envío real de pedidos no se prueba ni se habilita. El botón flotante redondo abre únicamente una conversación general, sin productos precargados.
- No se desplegó en Vercel en esta entrega: se preparó el código, la configuración de SEO demo y las instrucciones. El PR permanece para revisión.
- Las pruebas unitarias de Zustand en Node pueden advertir que localStorage no existe; la persistencia real se comprueba en las pruebas de navegador.

## Evidencia visual

![Inicio de escritorio](preview-desktop.png)

![Inicio móvil](preview-mobile.png)

## Ajuste de contacto y redes

WhatsApp pasa a un botón flotante circular en todas las vistas, por encima de la barra móvil. El hero conserva las campañas automáticas sin controles visibles. Los enlaces de Instagram (@online_store_cabrera) y TikTok (@online.store.cabr) se transcribieron de las capturas proporcionadas; no se publican métricas de seguidores.

Build y 8 pruebas E2E repetidas con enlaces y ausencia de controles verificados. Autoplay y Escape comprobados adicionalmente en Chrome.
