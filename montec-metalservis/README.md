# MONTEC Metalservis

Sitio estático de MONTEC Metalservis. La portada está en `index.html`; las páginas indexables de empresa, servicios, galería y contacto están en sus directorios respectivos.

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

## Galería de trabajos y teléfonos de contacto

- Estilos y comportamiento en `galeria.20261213.css` y `galeria.20261213.js` (archivos externos con nombre versionado; no alteran los hashes CSP de los bloques incrustados de `index.html`).
- Imágenes en `img/` (WebP). Para añadir una foto: copiarla a `img/` con nombre versionado y duplicar un `<li>` de `.gallery-grid` en `index.html`; el visor ampliado la detecta solo.
- Los teléfonos están en `.contact-phones` (enlaces `tel:`).

## URLs indexables

- Portada: https://montecmetalservis.com/
- Empresa: https://montecmetalservis.com/nosotros/
- Servicios: https://montecmetalservis.com/servicios/
- Galería: https://montecmetalservis.com/galeria/
- Contacto: https://montecmetalservis.com/contacto/

Cada página define su canonical y aparece en `sitemap.xml`. Mantén las rutas internas actualizadas al añadir páginas.
