# HelpTech_LP — Catálogo Web y Cotizador Comercial

> **Soluciones web en tus procesos** · La Paz - Bolivia

Sitio comercial y vitrina interactiva de **HelpTech_LP**, diseñado para captar nuevos clientes, recibir solicitudes de proyectos a medida y comercializar las soluciones web ya desarrolladas.

---

## Stack Tecnológico

- **Frontend:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- **Animaciones y Scroll:** GSAP 3 (`@gsap/react`, `ScrollTrigger`) sincronizado con **Lenis Smooth Scroll** (`lenis/react`)
- **Superficies Visuales:** **Paper Shaders** (`@paper-design/shaders-react` — `GrainGradient` y `MeshGradient`) con pausa automática fuera de pantalla (`IntersectionObserver`) y soporte `prefers-reduced-motion`
- **Iconografía:** `lucide-react`
- **Despliegue:** Configurado para **Vercel** (`vercel.json`) con code-splitting optimizado (`vendor-react`, `vendor-motion`, `vendor-shaders`)

---

## Estructura del Proyecto

```text
HELPTECH_LP/
├── public/
│   ├── assets/                 # Logos oficiales (modo claro, modo oscuro, Certix)
│   └── previews/               # GIFs animados livianos (16.7 fps, 21–53 KB c/u)
├── src/
│   ├── components/
│   │   ├── previews/
│   │   │   ├── InteractivePreview.tsx    # Simulaciones interactivas por sistema
│   │   │   └── ProductMediaRenderer.tsx  # Selector Interactivo / GIF / Imagen / Video
│   │   ├── AdminPanel.tsx                # Panel de administración protegido por PIN
│   │   ├── CatalogSection.tsx            # Vitrina asimétrica en 3 escalas + filtros
│   │   ├── ContactFooter.tsx             # Cierre comercial con shader y redes
│   │   ├── FloatingWhatsApp.tsx          # Botón flotante a WhatsApp
│   │   ├── HeroSection.tsx               # Portada con escenario interactivo
│   │   ├── Navbar.tsx                    # Barra superior + modo claro/oscuro
│   │   ├── ProductDetailModal.tsx        # Ficha detallada y demo de cada producto
│   │   ├── ProjectBuilderSection.tsx     # Cotizador interactivo (#cotizar)
│   │   ├── ServicesAndProcessSection.tsx # Capacidades y forma de trabajo
│   │   ├── ShaderBackdrop.tsx            # Shaders optimizados con pausa fuera de vista
│   │   └── SmoothScroll.tsx              # Lenis + GSAP ScrollTrigger sync
│   ├── context/
│   │   └── SiteDataContext.tsx           # Estado global, tema y persistencia localStorage
│   ├── data/
│   │   └── defaultSiteData.ts            # Datos por defecto de marca y catálogo
│   ├── lib/
│   │   └── gsap.ts                       # Registro único de plugins GSAP
│   ├── types/
│   │   └── site.ts                       # Tipos TypeScript del sitio y catálogo
│   └── utils/
│       └── contactLinks.ts               # Generadores de enlaces WhatsApp y correo
├── index.html
├── vercel.json
└── vite.config.ts
```

---

## Catálogo Incluido (8 Sistemas)

| Sistema | Rubro | Modalidades | Vista previa |
| :--- | :--- | :--- | :--- |
| **Feria — Marketplace Multi-Tienda** | Comercio | SaaS · Licencia · A medida | Interactiva + `feria.gif` |
| **Certix — Certificados en Lote** | Automatización | Licencia · A medida | Interactiva + `certix.gif` |
| **SGAF — Gestión Académica y Financiera** | Educación | SaaS · Licencia · A medida | Interactiva + `sgaf.gif` + Demo Vercel |
| **Nexora Academy — Portal de Cursos** | Educación | SaaS · Licencia · A medida | Interactiva + `nexora.gif` + Demo Vercel |
| **Caja Chica Pro — Control Multiunidad** | Finanzas | Licencia · A medida | Interactiva + `cajachica.gif` |
| **VacunaTrack — Registro de Vacunación** | Salud | Licencia · A medida | Interactiva + `vacunatorio.gif` |
| **Salud Integral — Gestión de Clínicas** | Salud | SaaS · Licencia · A medida | Interactiva + `clinica.gif` |
| **Albergue Esperanza — Gestión y Adopción** | Social | Licencia · A medida | Interactiva + `albergue.gif` |

---

## Panel de Administración (`#admin`)

Accede desde el botón **Admin** en el pie de página o entrando directamente a `/#admin`.

- **PIN inicial:** `2026` *(modificable en la pestaña **Publicar, Respaldo y PIN**)*.
- **Qué puedes editar en vivo:**
  - Datos de marca: nombre, eslogan, textos principales, colores primario/acento y logos claro/oscuro.
  - Contacto y redes: WhatsApp, correo, ubicación, Facebook, Instagram y GitHub.
  - Catálogo de productos: crear, editar, ocultar o eliminar proyectos y elegir el modo de vista previa (`Mixto`, `Priorizar Multimedia` o `Solo Interactivo`).
  - Multimedia: subir imágenes, GIFs o videos cortos (`.mp4`/`.webm`) o pegar URLs externas.

### Cómo hacer permanentes tus cambios en producción

1. Edita y previsualiza tus cambios desde el **Panel de Administración** (se guardan al instante en `localStorage`).
2. Para videos pesados o GIFs definitivos, colócalos en `public/previews/` y referéncialos como `/previews/archivo.mp4` o `/previews/archivo.gif`.
3. Exporta la configuración con **Exportar JSON** y actualiza `src/data/defaultSiteData.ts` antes de hacer `git push` para publicarlos a todos los visitantes.

---

## Instalación y Comandos

Requisitos: **Node.js 20+** y `npm`.

```powershell
# Instalar dependencias
npm install

# Ejecutar en desarrollo (acceso local y en red)
npm run dev -- --host

# Verificar tipos TypeScript
npm run typecheck

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

---

## Despliegue en Vercel

1. Conecta el repositorio `https://github.com/makaveli171093/portafolio.git` en Vercel.
2. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
3. Cada push a `main` desplegará automáticamente la última versión.

---

## Contacto

- **Empresa:** HelpTech_LP — *Soluciones web en tus procesos*
- **Ubicación:** La Paz - Bolivia
- **WhatsApp:** `+591 61170006`
- **Correo:** `helptechlp@gmail.com`
- **Instagram:** [@_helptech_lp](https://www.instagram.com/_helptech_lp)
- **Facebook:** [HelpTech_LP](https://www.facebook.com/share/1CVMVwH39M/)
