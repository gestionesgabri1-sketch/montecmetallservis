# MONTEC Metalservis

Landing estática reconstruida a partir de las capturas móviles entregadas. `index.html` es autónomo: incluye sus estilos y comportamiento para poder abrirse directamente desde Archivos en Android o iOS.

## Ejecutar localmente

Abre `index.html` directamente en un navegador o desde la app Archivos; no requiere que se carguen archivos auxiliares. También puede servirse desde esta carpeta con un servidor estático.

## Seguridad y privacidad

- No se usan API keys ni servicios de terceros en el cliente.
- `_headers` contiene cabeceras para hosting compatible (por ejemplo, Netlify). Configura las equivalentes en el servidor/CDN elegido.
- El consentimiento se guarda únicamente en `localStorage`; no se cargan cookies opcionales.
- Antes de publicar, completar identidad legal y política de privacidad con los datos del titular.
