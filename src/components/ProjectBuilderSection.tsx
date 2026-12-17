import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Mail,
  MessageCircle,
  Rocket,
  ShoppingBag,
  Sparkles,
  Wand2,
  Zap,
} from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductItem } from '../types/site';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

interface ProjectBuilderSectionProps {
  preselectedProduct?: ProductItem | null;
  onClearPreselected?: () => void;
}

interface GoalOption {
  id: string;
  title: string;
  desc: string;
  icon: typeof Rocket;
  suggestedSlug?: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'presencia',
    title: 'Mostrar mi negocio y atraer clientes',
    desc: 'Una página profesional que explique lo que haces y genere consultas por WhatsApp.',
    icon: Rocket,
  },
  {
    id: 'vender',
    title: 'Vender productos o cursos por internet',
    desc: 'Catálogo online con pedidos, varias tiendas o inscripción a cursos.',
    icon: ShoppingBag,
    suggestedSlug: 'feria',
  },
  {
    id: 'gestionar',
    title: 'Ordenar mi negocio por dentro',
    desc: 'Controlar citas, alumnos, caja, inventario o registros sin depender de papeles.',
    icon: Briefcase,
    suggestedSlug: 'sgaf',
  },
  {
    id: 'automatizar',
    title: 'Ahorrar tiempo en tareas repetitivas',
    desc: 'Generar certificados, reportes o documentos automáticamente desde Excel.',
    icon: Zap,
    suggestedSlug: 'certix',
  },
  {
    id: 'adaptar',
    title: 'Adaptar un sistema del catálogo HelpTech_LP',
    desc: 'Partir de una solución ya probada y personalizarla con tu marca y reglas.',
    icon: Sparkles,
  },
];

const FEATURE_CHIPS = [
  { id: 'whatsapp', label: 'Botón directo a WhatsApp', hint: 'Recibe consultas en 1 clic' },
  { id: 'editable', label: 'Editar mis textos y fotos yo mismo', hint: 'Panel simple sin programar' },
  { id: 'roles', label: 'Cuentas para mi equipo', hint: 'Cada persona ve solo lo suyo' },
  { id: 'pagos', label: 'Control de pagos o caja', hint: 'Seguimiento de cobros y saldos' },
  { id: 'citas', label: 'Agenda de citas o reservas', hint: 'Horarios ordenados sin cruces' },
  { id: 'reportes', label: 'Reportes en PDF o Excel', hint: 'Descarga rápida para imprimir' },
  { id: 'catalogo', label: 'Catálogo de productos con pedidos', hint: 'Muestra precios y recibe pedidos' },
  { id: 'movil', label: 'Que funcione perfecto en celular', hint: 'Cómodo para clientes y personal' },
];

const STAGE_OPTIONS = [
  'Solo tengo la idea por ahora',
  'Ya tengo mi negocio funcionando',
  'Quiero mejorar una página o sistema actual',
];

const TIMELINE_OPTIONS = [
  'Lo antes posible',
  'En 1 a 2 meses',
  'Solo estoy cotizando opciones',
];

export function ProjectBuilderSection({
  preselectedProduct,
  onClearPreselected,
}: ProjectBuilderSectionProps) {
  const { data } = useSiteData();
  const { company, products } = data;
  const sectionRef = useRef<HTMLElement>(null);

  const [goalId, setGoalId] = useState<string>('presencia');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['whatsapp', 'movil']);
  const [stage, setStage] = useState<string>(STAGE_OPTIONS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [businessName, setBusinessName] = useState('');
  const [extraNote, setExtraNote] = useState('');
  const [baseProductName, setBaseProductName] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setGoalId('adaptar');
      setBaseProductName(preselectedProduct.name);
      if (preselectedProduct.category === 'Comercio') {
        setSelectedFeatures(['catalogo', 'whatsapp', 'editable', 'movil']);
      } else if (preselectedProduct.category === 'Salud') {
        setSelectedFeatures(['citas', 'roles', 'reportes', 'movil']);
      } else if (preselectedProduct.category === 'Finanzas') {
        setSelectedFeatures(['pagos', 'roles', 'reportes']);
      } else if (preselectedProduct.category === 'Automatización') {
        setSelectedFeatures(['reportes', 'editable']);
      }
    }
  }, [preselectedProduct]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.builder-reveal', {
          y: 26,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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

  const currentGoal = GOAL_OPTIONS.find((g) => g.id === goalId) ?? GOAL_OPTIONS[0];

  const smartSuggestion = useMemo(() => {
    if (baseProductName) return products.find((p) => p.name === baseProductName);
    if (selectedFeatures.includes('citas')) return products.find((p) => p.slug === 'clinica');
    if (selectedFeatures.includes('pagos') && goalId === 'gestionar')
      return products.find((p) => p.slug === 'cajachica');
    if (selectedFeatures.includes('catalogo') || goalId === 'vender')
      return products.find((p) => p.slug === 'feria');
    if (goalId === 'automatizar') return products.find((p) => p.slug === 'certix');
    if (currentGoal.suggestedSlug)
      return products.find((p) => p.slug === currentGoal.suggestedSlug);
    return undefined;
  }, [baseProductName, selectedFeatures, goalId, currentGoal, products]);

  const featureLabels = selectedFeatures
    .map((id) => FEATURE_CHIPS.find((f) => f.id === id)?.label)
    .filter(Boolean) as string[];

  const summaryMessage = useMemo(() => {
    const lines = [
      `Hola ${company.name}, armé mi idea de proyecto en su web y quisiera una cotización:`,
      '',
      `• Objetivo principal: ${currentGoal.title}`,
      ...(baseProductName ? [`• Sistema base de interés: ${baseProductName}`] : []),
      ...(businessName.trim() ? [`• Mi negocio / rubro: ${businessName.trim()}`] : []),
      `• Lo que me gustaría incluir: ${featureLabels.length ? featureLabels.join(', ') : 'A definir juntos'}`,
      `• Etapa actual: ${stage}`,
      `• Tiempo estimado: ${timeline}`,
      ...(extraNote.trim() ? [`• Comentario adicional: ${extraNote.trim()}`] : []),
    ];
    return lines.join('\n');
  }, [
    company.name,
    currentGoal.title,
    baseProductName,
    businessName,
    featureLabels,
    stage,
    timeline,
    extraNote,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section
      id="arma-tu-idea"
      ref={sectionRef}
      className="relative border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#070b14]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="builder-reveal max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-sky-300">
            <Wand2 className="h-3.5 w-3.5" />
            Cotizador guiado · Sin tecnicismos
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            ¿No sabes cómo explicarlo técnicamente? Arma tu idea en 3 pasos
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Elige en palabras simples lo que necesitas para tu negocio. Nosotros lo traducimos en
            una propuesta clara y te respondemos con opciones reales.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left interactive steps */}
          <div className="builder-reveal space-y-7 lg:col-span-7">
            {/* Step 1 */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0d1527]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  1. ¿Qué necesitas lograr principalmente?
                </h3>
                <span className="font-mono-tech text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                  Paso 1 de 3
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {GOAL_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = goalId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setGoalId(opt.id);
                        if (opt.id !== 'adaptar') {
                          setBaseProductName('');
                          onClearPreselected?.();
                        }
                      }}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/90 ring-2 ring-blue-500/20 dark:border-sky-400 dark:bg-blue-950/50'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                          {opt.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {goalId === 'adaptar' && (
                <div className="mt-4 rounded-xl border border-blue-500/30 bg-blue-500/5 p-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    ¿Cuál sistema del catálogo te llamó la atención?
                  </label>
                  <select
                    value={baseProductName}
                    onChange={(e) => setBaseProductName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="">Aún no decido, oriéntenme</option>
                    {products
                      .filter((p) => p.visible)
                      .map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0d1527]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  2. ¿Qué te gustaría que incluya?
                </h3>
                <span className="font-mono-tech text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                  Paso 2 de 3
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Puedes marcar todas las opciones que creas útiles para tu día a día.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {FEATURE_CHIPS.map((feat) => {
                  const active = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/90 dark:border-sky-400 dark:bg-blue-950/50'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {feat.label}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {feat.hint}
                        </p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0d1527]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  3. Tu momento actual y detalles opcionales
                </h3>
                <span className="font-mono-tech text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                  Paso 3 de 3
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ¿En qué etapa está tu proyecto?
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {STAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setStage(opt)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          stage === opt
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ¿Para cuándo te gustaría tenerlo?
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimeline(opt)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          timeline === opt
                            ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Nombre de tu negocio o rubro (opcional)
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ej. Clínica Dental Sur, Tienda de ropa..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Algo más que quieras contarnos (opcional)
                    </label>
                    <input
                      type="text"
                      value={extraNote}
                      onChange={(e) => setExtraNote(e.target.value)}
                      placeholder="Ej. Quiero empezar con algo sencillo y luego crecer"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right sticky summary card */}
          <div className="builder-reveal lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-blue-500/30 bg-white p-6 shadow-xl shadow-blue-950/10 dark:bg-[#0d1527] dark:shadow-blue-950/40">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                    Tu intención de proyecto
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-950 dark:text-white">
                    Resumen listo para cotizar
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-sky-300"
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

              <div className="mt-4 space-y-3.5 text-sm">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Lo que buscas lograr
                  </p>
                  <p className="mt-0.5 font-bold text-slate-900 dark:text-white">
                    {currentGoal.title}
                  </p>
                  {baseProductName && (
                    <p className="mt-0.5 text-xs font-medium text-blue-600 dark:text-sky-400">
                      Base seleccionada: {baseProductName}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Funciones elegidas ({featureLabels.length})
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {featureLabels.length > 0 ? (
                      featureLabels.map((lbl) => (
                        <span
                          key={lbl}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                          {lbl}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500">
                        Te ayudamos a definir lo esencial en una charla corta.
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-[#090f1d]">
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">Etapa</p>
                    <p className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                      {stage}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">Plazo</p>
                    <p className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                      {timeline}
                    </p>
                  </div>
                </div>

                {smartSuggestion && (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs">
                    <p className="font-bold text-emerald-800 dark:text-emerald-300">
                      Recomendación rápida de HelpTech_LP
                    </p>
                    <p className="mt-1 leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
                      Ya contamos con una base llamada{' '}
                      <strong className="font-bold">{smartSuggestion.shortName}</strong> que puede
                      acelerar tu lanzamiento y reducir inversión inicial.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(company, summaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enviar mi idea por WhatsApp</span>
                </a>
                <a
                  href={buildMailtoUrl(
                    company,
                    `Cotización de proyecto${businessName ? ` - ${businessName}` : ''}`,
                    summaryMessage
                  )}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <Mail className="h-4 w-4" />
                  <span>Enviar resumen por correo</span>
                </a>
              </div>

              <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
                Sin compromiso · Respuesta directa desde {company.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
