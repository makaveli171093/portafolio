import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Search } from 'lucide-react';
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.catalog-card', { y: 20, opacity: 0 });
        ScrollTrigger.batch('.catalog-card', {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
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

  return (
    <section
      id="catalogo"
      ref={sectionRef}
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#080d18]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              Catálogo de sistemas
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
              Explora cada solución en funcionamiento o solicita una demostración adaptada a tu negocio.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar sistema o rubro"
              aria-label="Buscar sistema o rubro"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-800 dark:bg-[#0d1526] dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Category filter bar */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-slate-950 text-white dark:bg-blue-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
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
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {visibleProducts.map((product) => {
              const waUrl = buildWhatsAppUrl(
                company,
                `Hola ${company.name}, quisiera una demo y cotización de "${product.name}".`
              );

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="catalog-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-slate-950/10 dark:border-slate-800/90 dark:bg-[#0c1324] dark:hover:border-sky-400/40 dark:hover:shadow-black/40"
                >
                  <div className="relative h-60 w-full bg-[#070b14] p-3 sm:h-64">
                    <ProductMediaRenderer product={product} compact />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-xs font-bold tracking-wide"
                        style={{ color: product.accentColor }}
                      >
                        {product.category}
                      </span>
                      <div className="flex gap-1.5">
                        {product.modalities.map((m) => (
                          <span
                            key={m}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800/90 dark:text-slate-300"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-extrabold tracking-[-0.02em] text-slate-950 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {product.realWorldApplication}
                    </p>

                    <div
                      className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80"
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
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brand-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Solicitar Demo</span>
                      </a>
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
