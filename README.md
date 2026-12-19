# HelpTech_LP — Catálogo Web y Cotizador

> **Soluciones web en tus procesos** · La Paz - Bolivia

Sitio comercial de **HelpTech_LP** desarrollado con **React + TypeScript + Vite + Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis Smooth Scroll** y **Paper Shaders** (`@paper-design/shaders-react`).

## Qué incluye

- **Catálogo con 8 sistemas:** Feria Marketplace Multi-Tienda, Certix, SGAF, Nexora Academy, Caja Chica Pro, VacunaTrack, Clínica Salud Integral y Albergue Esperanza.
- **Vistas previas mixtas:** Simulación interactiva en vivo y GIF animado liviano (`/public/previews/*.gif`), además de soporte para imágenes o videos cortos personalizados.
- **Cotizador directo (`#cotizar`):** El cliente elige el tipo de proyecto y funciones clave, con envío inmediato por WhatsApp o correo.
- **Panel de Administración (`#admin` o botón `Admin` en el pie de página):**
  - PIN inicial: `2026` (cambiable dentro del panel).
  - Edita marca, eslogan, logos, paleta de colores, contacto, redes sociales, proyectos e imágenes/GIFs/videos, con respaldo JSON.
- **Experiencia fluida:** Lenis sincronizado con `gsap.ticker` y `ScrollTrigger`, fondos atmosféricos con Paper Shaders y soporte completo de `prefers-reduced-motion`.

## Ejecución local

```powershell
npm install
npm run dev
```

Compilación de producción:

```powershell
npm run build
```
