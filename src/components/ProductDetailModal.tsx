import { useEffect } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
  Mail,
  MessageCircle,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductItem } from '../types/site';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';
import { ProductMediaRenderer } from './previews/ProductMediaRenderer';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onCustomizeProduct: (product: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onCustomizeProduct,
}: ProductDetailModalProps) {
  const { data } = useSiteData();
  const { company } = data;

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const waUrl = buildWhatsAppUrl(
    company,
    `Hola ${company.name}, vi "${product.name}" en su catálogo web. Me gustaría solicitar una demostración y cotización para implementarlo en mi negocio.`
  );
  const mailUrl = buildMailtoUrl(
    company,
    `Solicitud de Demo / Cotización: ${product.name}`,
    `Hola equipo de ${company.name},\n\nMe interesa conocer la demo y opciones de implementación (${product.modalities.join(' / ')}) para "${product.name}".\n\nMi negocio / institución:\nTeléfono de contacto:\n`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalles de ${product.name}`}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1222]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur dark:border-slate-800 dark:bg-[#0b1222]/95">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{
                  backgroundColor: `${product.accentColor}22`,
                  color: product.accentColor,
                }}
              >
                {product.category}
              </span>
              {product.modalities.map((m) => (
                <span
                  key={m}
                  className="rounded border border-slate-200 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {m}
                </span>
              ))}
            </div>
            <h3 className="mt-1 truncate font-display text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white">
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Cerrar vista previa"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Interactive / GIF preview */}
          <div className="h-[300px] sm:h-[360px]">
            <ProductMediaRenderer product={product} />
          </div>

          {/* Commercial pitch */}
          <div className="grid gap-5 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  Qué resuelve este sistema
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {product.summary}
                </p>
              </div>

              <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 dark:bg-blue-500/10">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Aplicación en la vida real
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {product.realWorldApplication}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Capacidades principales
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right sidebar info */}
            <div className="space-y-4 md:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0f192f]">
                <p className="font-mono-tech text-xs font-bold text-blue-600 dark:text-sky-400">
                  IMPACTO CLAVE
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  {product.impactMetric.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {product.impactMetric.label}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0f192f]">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  <Building2 className="h-3.5 w-3.5 text-blue-500" />
                  Ideal para
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {product.idealFor.map((target) => (
                    <span
                      key={target}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {target}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0f192f]">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  <Code2 className="h-3.5 w-3.5 text-sky-500" />
                  Tecnología base
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#090f1d]">
            <div className="flex flex-wrap items-center gap-2">
              {product.liveDemoUrl && (
                <a
                  href={product.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-sky-300"
                >
                  <span>Abrir demo en vivo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onCustomizeProduct(product)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/20 dark:text-sky-300"
              >
                <Wand2 className="h-4 w-4" />
                <span>Adaptarlo en el cotizador</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={mailUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <Mail className="h-4 w-4" />
                <span>Por correo</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-semibold text-white transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar Demo por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
