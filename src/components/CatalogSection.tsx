import { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  MessageCircle,
  Search,
  Sparkles,
  Store,
} from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { DeliveryModality, ProductCategory, ProductItem } from '../types/site';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { ProductMediaRenderer } from './previews/ProductMediaRenderer';

interface CatalogSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

const CATEGORIES: Array<'Todos' | ProductCategory> = [
  'Todos',
  'Comercio',
  'Educación',
  'Salud',
  'Finanzas',
  'Automatización',
  'Social',
];

const MODALITIES: Array<'Todas' | DeliveryModality> = [
  'Todas',
  'Licencia',
  'SaaS',
  'A medida',
];

export function CatalogSection({ onSelectProduct }: CatalogSectionProps) {
  const { data } = useSiteData();
  const { company, products } = data;
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [selectedModality, setSelectedModality] = useState<'Todas' | DeliveryModality>('Todas');
  const [query, setQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.visible) return false;
      if (selectedCategory !== 'Todos' && p.category !== selectedCategory) return false;
      if (selectedModality !== 'Todas' && !p.modalities.includes(selectedModality)) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.realWorldApplication.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, selectedModality, query]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.catalog-card', { y: 24, opacity: 0 });
        ScrollTrigger.batch('.catalog-card', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: sectionRef, dependencies: [selectedCategory, selectedModality, query], revertOnUpdate: true }
  );

  return (
    <section
      id="catalogo"
      ref={sectionRef}
      className="relative border-t border-slate-200/80 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-sky-300">
              <Store className="h-3.5 w-3.5" />
              Vitrina de Soluciones HelpTech_LP
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Sistemas listos para implementar o adaptar a tu negocio
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Cada tarjeta incluye una <strong className="font-semibold text-slate-900 dark:text-white">vista previa interactiva</strong> y una{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">animación GIF liviana</strong> de cómo opera en la vida real. Haz clic para explorar módulos y solicitar tu demo.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por rubro o sistema..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/80 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Filters bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#0d1527]/90">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4 dark:border-slate-800">
            <span className="mr-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Modalidad:
            </span>
            {MODALITIES.map((mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => setSelectedModality(mod)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  selectedModality === mod
                    ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-white text-slate-600 hover:bg-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {mod}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        {visibleProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
            <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
              No encontramos sistemas con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSelectedModality('Todas');
                setQuery('');
              }}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {visibleProducts.map((product) => {
              const waUrl = buildWhatsAppUrl(
                company,
                `Hola ${company.name}, me interesa conocer más y solicitar una demo/cotización de "${product.name}".`
              );

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="catalog-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-[#0e1629] dark:hover:border-sky-400/50 dark:hover:shadow-blue-950/40"
                >
                  {/* Preview stage */}
                  <div className="relative h-60 w-full bg-slate-950/95 p-3 sm:h-64">
                    <ProductMediaRenderer product={product} compact />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                          style={{
                            backgroundColor: `${product.accentColor}1f`,
                            color: product.accentColor,
                          }}
                        >
                          {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                          <Sparkles className="h-3 w-3 text-blue-500 dark:text-sky-400" />
                          {product.statusBadge}
                        </span>
                      </div>

                      <div className="flex gap-1">
                        {product.modalities.map((m) => (
                          <span
                            key={m}
                            className="rounded border border-slate-200 px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-slate-500 dark:border-slate-700/80 dark:text-slate-400"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-extrabold text-slate-950 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {product.tagline}
                    </p>

                    <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#090f1d] dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-sky-300">
                        Aplicación real:{' '}
                      </span>
                      {product.realWorldApplication}
                    </div>

                    {/* Footer actions */}
                    <div
                      className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Vista previa y detalles</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {product.liveDemoUrl && (
                          <a
                            href={product.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-sky-300"
                            title="Abrir demo en línea"
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brand-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Solicitar Demo / Cotizar</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
