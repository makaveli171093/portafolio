import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ClipboardCopy, Mail, MessageCircle, X } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductItem } from '../types/site';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

interface ProjectBuilderSectionProps {
  preselectedProduct?: ProductItem | null;
  onClearPreselected?: () => void;
}

const PROJECT_BASES = [
  { id: 'web', label: 'Página web', desc: 'Presentación comercial y contacto' },
  { id: 'tienda', label: 'Tienda o catálogo', desc: 'Productos, precios y pedidos', slug: 'feria' },
  { id: 'gestion', label: 'Sistema de gestión', desc: 'Citas, alumnos, caja o inventario', slug: 'sgaf' },
  { id: 'automatizacion', label: 'Automatización', desc: 'Certificados, reportes y procesos', slug: 'certix' },
];

const FEATURE_OPTIONS = [
  { id: 'whatsapp', label: 'Botón directo a WhatsApp' },
  { id: 'editable', label: 'Panel editable de contenido' },
  { id: 'usuarios', label: 'Usuarios y roles de equipo' },
  { id: 'pagos', label: 'Control de pagos o caja' },
  { id: 'citas', label: 'Agenda de citas o reservas' },
  { id: 'reportes', label: 'Reportes en PDF o Excel' },
];

export function ProjectBuilderSection({
  preselectedProduct,
  onClearPreselected,
}: ProjectBuilderSectionProps) {
  const { data } = useSiteData();
  const { company, products } = data;
  const sectionRef = useRef<HTMLElement>(null);

  const [baseId, setBaseId] = useState<string>('web');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['whatsapp']);
  const [note, setNote] = useState('');
  const [baseProductName, setBaseProductName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedProduct) return;
    setBaseProductName(preselectedProduct.name);
    if (preselectedProduct.category === 'Comercio') {
      setBaseId('tienda');
      setSelectedFeatures(['whatsapp', 'editable']);
    } else if (preselectedProduct.category === 'Salud') {
      setBaseId('gestion');
      setSelectedFeatures(['citas', 'usuarios', 'reportes']);
    } else if (preselectedProduct.category === 'Finanzas') {
      setBaseId('gestion');
      setSelectedFeatures(['pagos', 'usuarios', 'reportes']);
    } else if (preselectedProduct.category === 'Automatización') {
      setBaseId('automatizacion');
      setSelectedFeatures(['reportes', 'editable']);
    } else {
      setBaseId('gestion');
      setSelectedFeatures(['usuarios', 'whatsapp']);
    }
  }, [preselectedProduct]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.builder-block', {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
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

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentBase = PROJECT_BASES.find((b) => b.id === baseId) ?? PROJECT_BASES[0];
  const featureLabels = selectedFeatures
    .map((id) => FEATURE_OPTIONS.find((f) => f.id === id)?.label)
    .filter(Boolean) as string[];

  const matchedSystem = useMemo(() => {
    if (baseProductName) return products.find((p) => p.name === baseProductName);
    if (selectedFeatures.includes('citas')) return products.find((p) => p.slug === 'clinica');
    if (selectedFeatures.includes('pagos') && baseId === 'gestion') {
      return products.find((p) => p.slug === 'cajachica');
    }
    if (currentBase.slug) return products.find((p) => p.slug === currentBase.slug);
    return undefined;
  }, [baseProductName, selectedFeatures, baseId, currentBase, products]);

  const summaryMessage = useMemo(() => {
    const lines = [
      `Hola ${company.name}, quiero cotizar un proyecto:`,
      `• Base: ${baseProductName || currentBase.label}`,
      ...(featureLabels.length ? [`• Incluye: ${featureLabels.join(', ')}`] : []),
      ...(note.trim() ? [`• Detalle: ${note.trim()}`] : []),
    ];
    return lines.join('\n');
  }, [company.name, baseProductName, currentBase.label, featureLabels, note]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section
      id="cotizar"
      ref={sectionRef}
      className="border-t border-slate-200/80 bg-[#f6f8fc] py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#060a14]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="builder-block max-w-xl">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[3.35rem] dark:text-white">
            Arma tu proyecto
          </h2>
          <p className="mt-2.5 text-sm text-slate-500 sm:text-[15px] dark:text-slate-400">
            Elige lo que necesitas y envíanos tu base para recibir una propuesta.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left selector */}
          <div className="builder-block space-y-7 lg:col-span-7">
            {baseProductName && (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-3 text-sm">
                <div>
                  <span className="text-xs font-semibold text-blue-700 dark:text-sky-300">
                    Sistema base seleccionado:
                  </span>{' '}
                  <strong className="font-bold text-slate-950 dark:text-white">
                    {baseProductName}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBaseProductName('');
                    onClearPreselected?.();
                  }}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                  aria-label="Quitar sistema base"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Tipo de proyecto</p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {PROJECT_BASES.map((opt) => {
                  const active = baseId === opt.id && !baseProductName;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setBaseId(opt.id);
                        setBaseProductName('');
                        onClearPreselected?.();
                      }}
                      className={`rounded-xl border px-4 py-3.5 text-left transition ${
                        active
                          ? 'border-blue-600 bg-white ring-2 ring-blue-500/20 dark:border-sky-400 dark:bg-[#0e172a]'
                          : 'border-slate-200/90 bg-white/80 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0c1324] dark:hover:border-slate-700'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-950 dark:text-white">
                        {opt.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Qué incluye</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FEATURE_OPTIONS.map((feat) => {
                  const active = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200/90 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-800 dark:bg-[#0c1324] dark:text-slate-200 dark:hover:border-slate-600'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{feat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="builder-note"
                className="block text-sm font-bold text-slate-900 dark:text-white"
              >
                Tu negocio o idea (opcional)
              </label>
              <input
                id="builder-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej. Consultorio dental en Sopocachi, tienda de ropa..."
                className="mt-2.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-800 dark:bg-[#0c1324] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Right summary */}
          <div className="builder-block lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-lg shadow-slate-950/5 dark:border-slate-800 dark:bg-[#0c1324] dark:shadow-black/30">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <h3 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">
                  Resumen
                </h3>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Base</dt>
                  <dd className="mt-0.5 font-bold text-slate-950 dark:text-white">
                    {baseProductName || currentBase.label}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Funciones ({featureLabels.length})
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {featureLabels.length > 0 ? (
                      featureLabels.map((lbl) => (
                        <span
                          key={lbl}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {lbl}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500">A definir</span>
                    )}
                  </dd>
                </div>

                {matchedSystem && !baseProductName && (
                  <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 px-3.5 py-3 text-xs text-slate-700 dark:bg-blue-500/10 dark:text-slate-200">
                    Base sugerida del catálogo:{' '}
                    <strong className="font-bold text-slate-950 dark:text-white">
                      {matchedSystem.shortName}
                    </strong>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(company, summaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Cotizar por WhatsApp</span>
                </a>
                <a
                  href={buildMailtoUrl(company, `Cotización - ${company.name}`, summaryMessage)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-500 dark:border-slate-700 dark:text-slate-100 dark:hover:border-slate-500"
                >
                  <Mail className="h-4 w-4" />
                  <span>Enviar por correo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
