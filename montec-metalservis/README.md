# MONTEC Metalservis

Landing estática reconstruida a partir de las capturas móviles entregadas. `index.html` es autónomo: incluye sus estilos y comportamiento para poder abrirse directamente desde Archivos en Android o iOS.

## Ejecutar localmente

Abre `index.html` directamente en un navegador o desde la app Archivos; no requiere que se carguen archivos auxiliares. También puede servirse desde esta carpeta con un servidor estático.

## Seguridad y privacidad

- No se usan API keys ni servicios de terceros en el cliente.
- `_headers` contiene cabeceras para hosting compatible (por ejemplo, Netlify). Configura las equivalentes en el servidor/CDN elegido.
- El consentimiento se guarda únicamente en `localStorage`; no se cargan cookies opcionales.
- Antes de publicar, completar identidad legal y política de privacidad con los datos del titular.

## Rendimiento y publicación

- El HTML incorpora los estilos y el comportamiento de la primera vista, por lo que no hay CSS, fuentes, imágenes ni JavaScript externo en la ruta crítica del renderizado.
- `_headers` permite reutilizar el documento durante 10 minutos y sirve los recursos estáticos con una caché de un año. Al actualizar un CSS, JavaScript, fuente o imagen con `immutable`, publícalo con un nombre versionado (por ejemplo, `app.20261121.js`) y actualiza su referencia.
- Cloudflare Pages sirve Brotli o gzip automáticamente. Mantén el dominio definitivo sin redirecciones encadenadas; esa parte se configura en Cloudflare.
- `robots.txt` permite el rastreo y declara el sitemap canónico en `https://montecmetalservis.com/sitemap.xml`. Registra esa misma URL en Google Search Console.
