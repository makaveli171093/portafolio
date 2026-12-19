import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, X } from 'lucide-react';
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
    `Hola ${company.name}, quisiera una demostración y cotización de "${product.name}".`
  );
  const mailUrl = buildMailtoUrl(
    company,
    `Consulta sobre ${product.name}`,
    `Hola ${company.name},\n\nQuisiera conocer más sobre "${product.name}" (${product.modalities.join(' / ')}).\n\nNegocio:\nTeléfono:\n`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1222]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-[#0b1222]/95">
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl font-extrabold text-slate-950 sm:text-2xl dark:text-white">
              {product.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold" style={{ color: product.accentColor }}>
                {product.category}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400">
                {product.modalities.join(' · ')}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="h-[300px] sm:h-[360px]">
            <ProductMediaRenderer product={product} />
          </div>

          <div className="grid gap-8 md:grid-cols-12">
            <div className="space-y-5 md:col-span-7">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {product.summary}
              </p>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Aplicación real
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {product.realWorldApplication}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Funciones incluidas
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

            <div className="space-y-5 border-t border-slate-200 pt-5 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6 dark:border-slate-800">
              <div>
                <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  {product.impactMetric.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {product.impactMetric.label}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Ideal para
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.idealFor.map((target) => (
                    <span
                      key={target}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {target}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Tecnología
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono-tech text-[11px] text-slate-600 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              {product.liveDemoUrl && (
                <a
                  href={product.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
                >
                  <span>Abrir demo en vivo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onCustomizeProduct(product)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-slate-500 dark:border-slate-700 dark:text-slate-100"
              >
                Usar como base en cotizador
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={mailUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-slate-500 dark:border-slate-700 dark:text-slate-100"
              >
                <Mail className="h-4 w-4" />
                <span>Correo</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar Demo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
