# ForjaCore — Sitio Web

Proyecto estático modular listo para subir a cualquier hosting (Vercel, Netlify, Cloudflare Pages, GitHub Pages o servidor tradicional).

## Estructura de archivos

- `index.html` — Estructura principal, SEO/Open Graph y secciones de la landing.
- `css/styles.css` — Paleta de colores, gradientes, efecto glassmorphism y animaciones.
- `js/data.js` — Textos de los módulos de automatización y conversaciones del simulador omnicanal.
- `js/app.js` — Lógica interactiva (menú móvil, pestañas, simulador de chat, acordeón FAQ y modal de demo).
- `assets/images/` — Imágenes optimizadas separadas del HTML.

## Edición rápida

- **Cambiar textos del simulador o módulos:** edita `js/data.js`.
- **Conectar tu número de WhatsApp en el modal:** en `js/app.js`, reemplaza `'https://wa.me/?text='` por `'https://wa.me/TUNUMERO?text='` (con código de país, sin `+` ni espacios).
