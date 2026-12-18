# Historial de cambios

Todos los cambios importantes de [mananarica.com](https://mananarica.com) se anotan aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el sitio usa
[versionado semántico](https://semver.org/lang/es/): `MAYOR.MENOR.PARCHE`.

- **PARCHE** (1.0.**1**): correcciones de errores, precios o textos.
- **MENOR** (1.**1**.0): funciones o secciones nuevas que no rompen nada.
- **MAYOR** (**2**.0.0): rediseños o cambios grandes.

Fotos y precios nuevos van como PARCHE, salvo que agreguen un paquete nuevo (MENOR).

## [Sin publicar]

<!-- Anota aquí los cambios mientras trabajas; al publicar, renombra esta sección con la versión y la fecha. -->

### Agregado
- Sección **Políticas de compra y entrega** (`#politicas`, nueva en el menú y el pie de página):
  4 puntos clave destacados y las 9 políticas completas en acordeón. Contenido en `app/policies.tsx`.
- Recordatorios de entrega en el paso 3 del personalizador y resumen de políticas en el paso 4.
- Casilla obligatoria "Leí y acepto las políticas" antes de preparar la solicitud; la aceptación
  se incluye en el mensaje de WhatsApp.
- Bloque "Antes de pedir, ten a la mano…" en la sección de políticas.
- Campo **Tipo de lugar** en el paso 3 (casa, edificio, oficina, institución) con la indicación de
  entrega que aplica a cada uno; se incluye en el resumen y en el mensaje de WhatsApp.
- Avisos en la fecha: entrega para hoy, o para mañana después de las 6:00 p.m.
- Recordatorio en la dedicatoria: se imprime tal cual.

### Cambiado
- La sección "Detalles importantes" se reemplazó por las políticas oficiales (cambios de fecha con
  48 h, sin cancelaciones una vez preparado, pago solo por transferencia o depósito).
- Anticipación alineada a las políticas: "pedidos hasta las 6:00 p.m., sujetos a agenda" en el
  inicio, la pregunta frecuente y el pie de página (se quitó el "24 h").
- Pago alineado a las políticas: transferencia o depósito con comprobante; se quitó el cálculo del
  anticipo del 50% del mensaje de WhatsApp.
- El menú principal se muestra desde 1024 px para que quepan los 5 enlaces.

## [1.0.1] - 2026-11-05

### Cambiado
- Catálogo PDF actualizado.

## [1.0.0] - 2026-11-04

Primera versión oficial del sitio en producción.

### Agregado
- Campo opcional **Ubicación en Google Maps** en el paso de entrega, con instrucciones para
  copiar el enlace. Se incluye en el mensaje de WhatsApp y en el resumen del pedido.
- Versión del sitio visible en el pie de página.
- Este historial de cambios.

### Cambiado
- Fotos de los paquetes actualizadas y nuevas imágenes.

### Corregido
- Los emojis del mensaje de WhatsApp llegaban como "�" en WhatsApp Web y de escritorio.
  Ahora el enlace usa `api.whatsapp.com` en lugar de `wa.me`.

## Antes de 1.0.0

Resumen del trabajo previo, tomado del historial de Git.

### Octubre 2026
- Catálogo actualizado con paquetes nuevos e imágenes sin precios.
- Nuevo horario de atención y nuevo formato del mensaje de WhatsApp.
- Temas de temporada automáticos (amor, niños, mamá, papá, patrias, Halloween, Día de Muertos,
  Navidad), modo claro/oscuro y tipografías Fraunces + Nunito Sans.
- SEO: dominio mananarica.com, sitemap, robots, metadatos, favicon, datos estructurados de
  negocio local y enlaces a redes sociales.
- Corrección de la carga de fuentes en producción.
- Ajustes de precios y contenido de los paquetes.

### Septiembre 2026
- Imágenes optimizadas en WebP responsivo (480/900) con carga diferida.
- Sección de ocasiones y personalización del desayuno.
- Paquetes, fotos y diseño de la página actualizados.
- Enlace a Estudio Binario Mx en el pie de página.

### Agosto 2026
- Primera versión de la página.

[Sin publicar]: https://github.com/estudiobinariomx-dev/manana-rica/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/estudiobinariomx-dev/manana-rica/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/estudiobinariomx-dev/manana-rica/releases/tag/v1.0.0
