import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

const CAPABILITIES = [
  {
    title: 'Sistemas listos para operar',
    desc: 'Adaptamos cualquier solución de nuestro catálogo con tu marca, reglas y datos para acortar tiempos de entrega.',
  },
  {
    title: 'Desarrollo web a medida',
    desc: 'Construimos páginas comerciales, plataformas de reservas, control financiero o flujos internos según tu operación.',
  },
  {
    title: 'Implementación y soporte',
    desc: 'Despliegue en la nube o red local (LAN), capacitación para tu equipo y acompañamiento técnico desde La Paz.',
  },
];

export function ServicesAndProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cap-row', {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
          clearProps: 'transform,opacity,visibility',
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#080d18]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
            Cómo trabajamos
          </h2>
          <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Relevamos tu proceso, te mostramos una vista previa funcional y entregamos tu plataforma lista para usar.
          </p>
        </div>

        <div className="divide-y divide-slate-200/90 lg:col-span-7 dark:divide-slate-800">
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className="cap-row py-6 first:pt-0 last:pb-0">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {cap.title}
              </h3>
              <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
