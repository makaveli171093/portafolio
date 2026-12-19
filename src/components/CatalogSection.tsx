import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, Search } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductCategory, ProductItem } from '../types/site';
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

export function CatalogSection({ onSelectProduct }: CatalogSectionProps) {
  const { data } = useSiteData();
  const { company, products } = data;
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [query, setQuery] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.visible) return false;
      if (selectedCategory !== 'Todos' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.realWorldApplication.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, query]);

  const useEditorialScale =
    selectedCategory === 'Todos' && query.trim() === '' && visibleProducts.length >= 4;

  const flagship = useEditorialScale ? visibleProducts[0] : null;
  const featuredPair = useEditorialScale ? visibleProducts.slice(1, 3) : [];
  const shelfProducts = useEditorialScale ? visibleProducts.slice(3) : visibleProducts;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.catalog-card', { y: 18, opacity: 0 });
        ScrollTrigger.batch('.catalog-card', {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: 'expo.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: sectionRef, dependencies: [selectedCategory, query], revertOnUpdate: true }
  );

  const renderActions = (product: ProductItem, compactBtn = false) => {
    const waUrl = buildWhatsAppUrl(
      company,
      `Hola ${company.name}, quisiera una demo y cotización de "${product.name}".`
    );

    return (
      <div
        className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3.5 dark:border-slate-800/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-xs font-semibold text-slate-900 underline-offset-4 transition hover:text-blue-600 hover:underline dark:text-slate-100 dark:hover:text-sky-400"
          >
            Ver detalle
          </button>

          {product.liveDemoUrl && (
            <a
              href={product.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <span>Demo</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`brand-btn-primary inline-flex items-center gap-1.5 rounded-xl font-semibold text-white ${
            compactBtn ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>{compactBtn ? 'Cotizar' : 'Solicitar Demo'}</span>
        </a>
      </div>
    );
  };

  return (
    <section
      id="catalogo"
      ref={sectionRef}
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#080d18]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[3.35rem] dark:text-white">
              Catálogo de sistemas
            </h2>
            <p className="mt-2.5 text-sm text-slate-500 sm:text-[15px] dark:text-slate-400">
              Explora cada solución en funcionamiento o solicita una demostración adaptada a tu negocio.
            </p>
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar sistema o rubro"
              aria-label="Buscar sistema o rubro"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3.5 pl-9 text-xs text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-800 dark:bg-[#0d1526] dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Compact category filter bar */}
        <div className="mt-7 flex flex-wrap gap-1.5 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-slate-950 text-white dark:bg-blue-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No hay resultados para ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setQuery('');
              }}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Mostrar todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {/* TIER 1: Full-width Flagship Spotlight */}
            {flagship && (
              <article
                onClick={() => onSelectProduct(flagship)}
                className="catalog-card group grid cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-slate-950/10 lg:grid-cols-12 dark:border-slate-800/90 dark:bg-[#0c1324] dark:hover:border-sky-400/40"
              >
                <div className="h-64 bg-[#070b14] p-3 sm:h-80 lg:col-span-7 lg:h-auto lg:min-h-[340px]">
                  <ProductMediaRenderer product={flagship} />
                </div>

                <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: flagship.accentColor }}
                    >
                      {flagship.category}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {flagship.modalities.join(' · ')}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-slate-950 transition group-hover:text-blue-600 sm:text-3xl dark:text-white dark:group-hover:text-sky-400">
                    {flagship.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {flagship.realWorldApplication}
                  </p>

                  <ul className="mt-4 mb-6 space-y-1.5">
                    {flagship.highlights.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {renderActions(flagship)}
                </div>
              </article>
            )}

            {/* TIER 2: Medium Featured Pair */}
            {featuredPair.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {featuredPair.map((product) => (
                  <article
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="catalog-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0c1324] dark:hover:border-sky-400/40"
                  >
                    <div className="h-56 bg-[#070b14] p-3 sm:h-60">
                      <ProductMediaRenderer product={product} compact />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: product.accentColor }}
                        >
                          {product.category}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {product.modalities.join(' · ')}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-slate-950 transition group-hover:text-blue-600 sm:text-2xl dark:text-white dark:group-hover:text-sky-400">
                        {product.name}
                      </h3>

                      <p className="mt-2 mb-5 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300">
                        {product.realWorldApplication}
                      </p>

                      {renderActions(product)}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* TIER 3: Compact 3-Column Shelf */}
            {shelfProducts.length > 0 && (
              <div
                className={`grid gap-5 sm:grid-cols-2 ${
                  shelfProducts.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                }`}
              >
                {shelfProducts.map((product) => (
                  <article
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="catalog-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0c1324] dark:hover:border-sky-400/40"
                  >
                    <div className="h-48 bg-[#070b14] p-2.5">
                      <ProductMediaRenderer product={product} compact />
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: product.accentColor }}
                        >
                          {product.category}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {product.modalities.slice(0, 2).join(' · ')}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug tracking-[-0.02em] text-slate-950 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                        {product.name}
                      </h3>

                      <p className="mt-1.5 mb-4 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {product.tagline}
                      </p>

                      {renderActions(product, true)}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
