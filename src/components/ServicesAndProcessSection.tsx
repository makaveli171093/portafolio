import { useRef } from 'react';
import {
  Cog,
  Compass,
  Globe,
  Headphones,
  Layers,
  Rocket,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

const SERVICES = [
  {
    icon: Globe,
    title: 'Páginas web comerciales y vitrinas',
    desc: 'Sitios modernos y rápidos diseñados para proyectar confianza y convertir visitas en mensajes reales por WhatsApp.',
  },
  {
    icon: Layers,
    title: 'Sistemas web a medida para procesos',
    desc: 'Digitalizamos reservas, cajas, colegios, clínicas o inventarios adaptados a la forma en que realmente trabaja tu equipo.',
  },
  {
    icon: Workflow,
    title: 'Automatización de tareas y reportes',
    desc: 'Eliminamos el trabajo manual repetitivo: certificados por lote, planillas Excel, PDFs automáticos y alertas.',
  },
  {
    icon: ShieldCheck,
    title: 'Implementación y soporte continuo',
    desc: 'Te acompañamos desde la puesta en marcha en la nube o red local (LAN) hasta capacitación y mejoras futuras.',
  },
];

const STEPS = [
  {
    num: '01',
    icon: Compass,
    title: 'Escuchamos tu proceso',
    desc: 'Nos cuentas qué problema quieres resolver en palabras simples — sin reuniones eternas ni jerga técnica.',
  },
  {
    num: '02',
    icon: Cog,
    title: 'Propuesta y vista previa',
    desc: 'Te mostramos cómo funcionará tu sistema (o adaptamos una base ya probada de nuestro catálogo) antes de construir.',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Desarrollo y entregas claras',
    desc: 'Avanzamos con avances visibles para que valides cada pantalla desde tu celular o computadora.',
  },
  {
    num: '04',
    icon: Headphones,
    title: 'Lanzamiento y acompañamiento',
    desc: 'Entregamos tu plataforma lista para usar, capacitamos a tu equipo y seguimos disponibles cuando necesites crecer.',
  },
];

export function ServicesAndProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.service-card', {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          scrollTrigger: {
            trigger: '#servicios',
            start: 'top 82%',
            once: true,
          },
          clearProps: 'transform,opacity,visibility',
        });

        gsap.from('.process-step', {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '#proceso',
            start: 'top 82%',
            once: true,
          },
          clearProps: 'transform,opacity,visibility',
        });

        ScrollTrigger.refresh();
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Services */}
      <section
        id="servicios"
        className="border-t border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              Qué hacemos en HelpTech_LP
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Tecnología práctica puesta al servicio de tu negocio
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="service-card rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 transition hover:border-blue-500/40 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1527] dark:hover:border-sky-400/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950 dark:text-white">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        id="proceso"
        className="border-t border-slate-200/80 bg-slate-50 py-20 dark:border-slate-800/80 dark:bg-[#070b14]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              Proceso transparente
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              De tu idea al sistema funcionando en 4 pasos claros
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="process-step relative rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1527]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-2xl font-extrabold text-blue-600/35 dark:text-sky-400/35">
                      {st.num}
                    </span>
                    <Icon className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-950 dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
