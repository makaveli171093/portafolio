import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductItem } from '../types/site';
import { ProductMediaRenderer } from './previews/ProductMediaRenderer';
import { HeroShaderBackdrop } from './ShaderBackdrop';

interface HeroSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const { data, theme } = useSiteData();
  const { company, products } = data;
  const visibleProducts = products.filter((p) => p.visible);
  const spotlightPool = visibleProducts.filter((p) => p.featured).length
    ? visibleProducts.filter((p) => p.featured)
    : visibleProducts;

  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const activeProduct = spotlightPool[spotlightIdx % Math.max(1, spotlightPool.length)];
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 0.75 } });
        tl.addLabel('open')
          .from('.hero-copy > *', { y: 20, autoAlpha: 0, stagger: 0.08 }, 'open')
          .from('.hero-stage', { y: 24, autoAlpha: 0, duration: 0.85 }, 'open+=0.12');
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-[#f6f8fc] pt-16 pb-20 sm:pt-24 sm:pb-28 dark:bg-[#060a14]"
    >
      <HeroShaderBackdrop
        theme={theme}
        primaryColor={company.primaryColor}
        accentColor={company.accentColor}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy — monumental primary headline + compact secondary details */}
        <div className="hero-copy lg:col-span-6">
          <h1 className="font-display text-5xl font-extrabold leading-[0.96] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-[4.6rem] dark:text-white">
            {company.heroTitle}
          </h1>

          <p className="mt-6 max-w-[38ch] text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {company.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#catalogo"
              className="brand-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white"
            >
              <span>Ver catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#cotizar"
              className="inline-flex items-center rounded-xl border border-slate-300/90 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
            >
              Cotizar proyecto
            </a>
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
            {company.location} · Licencia, SaaS o desarrollo a medida
          </p>
        </div>

        {/* Right live stage — crisp solid surface for fast 60fps scroll */}
        <div className="hero-stage lg:col-span-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xl shadow-slate-950/10 dark:border-slate-800 dark:bg-[#0b1222] dark:shadow-black/50">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex flex-wrap gap-1.5">
                {spotlightPool.slice(0, 4).map((prod, idx) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSpotlightIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      idx === spotlightIdx % spotlightPool.length
                        ? 'bg-slate-950 text-white dark:bg-blue-600'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {prod.shortName}
                  </button>
                ))}
              </div>
              {activeProduct && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeProduct)}
                  className="text-[11px] font-semibold text-blue-600 transition hover:underline dark:text-sky-400"
                >
                  Abrir ficha
                </button>
              )}
            </div>

            {activeProduct && (
              <>
                <div className="h-[270px] sm:h-[305px]">
                  <ProductMediaRenderer key={activeProduct.id} product={activeProduct} />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 px-1 pt-1">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {activeProduct.name}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {activeProduct.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeProduct)}
                    className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-[11px] font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    Ver detalle
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
