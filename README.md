# HelpTech_LP — Vitrina Comercial y Catálogo de Soluciones Web

> **Soluciones web en tus procesos** · La Paz - Bolivia

Página comercial de **HelpTech_LP** construida con **React + TypeScript + Vite + Tailwind CSS + GSAP**, diseñada como ventana para captar nuevos clientes y comercializar sistemas web ya desarrollados.

## Características principales

- **Vitrina tipo tienda (8 productos mejorados):** Feria Marketplace Multi-Tienda, Certix, SGAF, Nexora Academy, Caja Chica Pro, VacunaTrack, Clínica Salud Integral y Albergue Esperanza.
- **Vistas previas mixtas:** Cada sistema combina una **simulación interactiva en vivo** (con botones y tabs reales) y un **GIF animado liviano** (`/public/previews/*.gif`), además de soportar videos MP4/WebM o capturas personalizadas.
- **Cotizador guiado sin tecnicismos (`#arma-tu-idea`):** Permite a clientes sin conocimientos técnicos armar su intención de proyecto en 3 pasos sencillos y enviarla lista por WhatsApp o correo.
- **Panel de Administración integrado (`#admin` o botón en el pie de página):**
  - PIN inicial por defecto: `2026` (modificable dentro del panel).
  - Edita en vivo: datos de contacto (WhatsApp, correo, ubicación, Facebook, Instagram, GitHub), eslogan, logos claro/oscuro, paleta de colores, proyectos e imágenes/GIFs/videos.
  - Exportación e importación en JSON para respaldar o publicar tus cambios.
- **Animaciones GSAP + ScrollTrigger:** Respetando `prefers-reduced-motion` y limpieza automática con `@gsap/react`.
- **Tema Oscuro Tech + Modo Claro opcional.**

## Ejecución local

```powershell
npm install
npm run dev
```

Compilación para producción (Vercel / Netlify):

```powershell
npm run build
```

## Cómo reemplazar imágenes, GIFs o videos fácilmente

1. **Desde la web (Panel de Administración):** Haz clic en **Panel de Administración** al final de la página (PIN inicial `2026`), entra a **Proyectos y Multimedia**, sube tu imagen/GIF/video corto o pega la URL.
2. **Para archivos permanentes en producción:** Coloca tus nuevos archivos `.gif`, `.png`, `.webp` o `.mp4` dentro de `public/previews/` y referéncialos como `/previews/mi-archivo.gif` en el panel o en `src/data/defaultSiteData.ts`.
