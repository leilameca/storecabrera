# Dynamic Shopping: criterio de diseño

La maqueta V2 se conserva en `maqueta-v2.html`. Se reutilizan su composición de hero y dos promociones laterales, categorías, descubrimiento, bento y carrito lateral. El README remoto se revisó antes de implementar: el repositorio contenía únicamente un archivo `readme`, sin aplicación ni logos.

Paleta: rojo #E60023, tinta #111111, blanco #FFFFFF, superficie #F5F5F5, borde #E5E5E5. Tema oscuro con superficies neutras. Plus Jakarta Sans local: títulos de peso 800, cuerpo 400/500, botones 700. Ancho máximo 1440px, márgenes adaptables, alineación izquierda.

Composición: navegación utilitaria discreta → hero rojo dominante (2/3) + dos escaparates de hogar/tecnología (1/3) → categorías con objetos → descubrimiento en cinco columnas → editorial de belleza/accesorios → novedades y CTA de atención. En móvil: hero único, escaparates en dos columnas, productos en dos columnas y navegación inferior.

La singularidad está en el escaparate comercial de objetos sobre el rojo de Cabrera. Se eliminan el ticker continuo, afirmaciones de popularidad y descuentos ficticios, estrellas de valoración y contadores sin evidencia. Las animaciones responden a las acciones; solo el carrusel cambia automáticamente, sin controles visibles; se detiene por interacción, Escape o movimiento reducido.

Arquitectura: App Router con páginas estáticas de inicio, catálogo y 25 URLs de producto. Componentes cliente limitados a controles interactivos; catálogo en archivo tipado, carrito Zustand persistido y generador de mensajes puro. Sin API, base de datos ni pagos.
