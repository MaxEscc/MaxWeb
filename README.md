# Max Escalante · Portafolio

Portafolio personal con Next.js 13, React y Tailwind CSS.

## Desarrollo

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. Para comprobar producción: `npm run build`.

## Contenido

- `pages/index.js`: portada y proyectos web destacados.
- `pages/work/index.js`: catálogo con filtros por categoría.
- `data/projects.js`: textos, tecnologías y capturas de los 12 proyectos originales.
- `components/Projects.js`: tarjetas, detalles y navegación entre capturas.
- `pages/about/index.js`: presentación, tecnologías y formación.
- `pages/contact/index.js`: círculos originales y enlaces de contacto.
- `styles/globals.css`: diseño adaptable y preferencias de movimiento reducido.

Los proyectos sin imágenes muestran «Capturas por añadir». Para agregar capturas, guarda los archivos en `public` y actualiza `mainImage` y `gallery`. No se incluyen botones de demo, repositorio individual o descarga de CV porque todavía no hay destinos para ellos en el proyecto.

Las rutas anteriores de servicios y testimonios se conservan, pero quedan fuera de la navegación principal. El rediseño se trabaja localmente; publicar en Netlify es un paso separado.
