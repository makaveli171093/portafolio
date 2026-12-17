import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, MapPin, Sparkles, Wand2 } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSiteData } from '../context/SiteDataContext';
import type { ProductItem } from '../types/site';
import { ProductMediaRenderer } from './previews/ProductMediaRenderer';

interface HeroSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const { data } = useSiteData();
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
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } });
        tl.addLabel('start')
          .from('.hero-badge', { y: 18, autoAlpha: 0 }, 'start')
          .from('.hero-title', { y: 26, autoAlpha: 0 }, 'start+=0.1')
          .from('.hero-sub', { y: 20, autoAlpha: 0 }, 'start+=0.2')
          .from('.hero-actions', { y: 18, autoAlpha: 0 }, 'start+=0.3')
          .from('.hero-stats > div', { y: 16, autoAlpha: 0, stagger: 0.08 }, 'start+=0.38')
          .from('.hero-stage', { y: 28, scale: 0.97, autoAlpha: 0, duration: 0.85 }, 'start+=0.2');
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-slate-50 pt-14 pb-20 sm:pt-20 sm:pb-28 dark:bg-[#070b14]"
    >
      {/* Background tech grid + soft luminous orbs */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-3xl opacity-20 dark:opacity-25"
        style={{
          background:
            'radial-gradient(circle, var(--brand-primary) 0%, var(--brand-accent) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-6">
          <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-sky-300">
            <MapPin className="h-3.5 w-3.5" />
            <span>{company.heroEyebrow}</span>
          </div>

          <h1 className="hero-title mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] dark:text-white">
            {company.heroTitle.split('listos').length > 1 ? (
              <>
                {company.heroTitle.split('listos')[0]}
                <span className="brand-gradient-text">listos</span>
                {company.heroTitle.split('listos')[1]}
              </>
            ) : (
              company.heroTitle
            )}
          </h1>

          <p className="hero-sub mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {company.heroSubtitle}
          </p>

          <div className="hero-actions mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#catalogo"
              className="brand-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition"
            >
              <Layers className="h-4 w-4" />
              <span>Explorar catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#arma-tu-idea"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/60 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
            >
              <Wand2 className="h-4 w-4 text-blue-500 dark:text-sky-400" />
              <span>Arma tu proyecto sin tecnicismos</span>
            </a>
          </div>

          <div className="hero-stats mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                {visibleProducts.length}+
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Sistemas listos para adaptar
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                5 Rubros
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Salud, Educación, Comercio y más
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                100%
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Enfocados en tus procesos reales
              </p>
            </div>
          </div>
        </div>

        {/* Right live interactive showcase stage */}
        <div className="hero-stage lg:col-span-6">
          <div className="relative rounded-2xl border border-slate-200/90 bg-white/90 p-3 shadow-2xl shadow-blue-950/10 backdrop-blur dark:border-slate-800 dark:bg-[#0d1424]/95 dark:shadow-blue-950/50">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Vista previa interactiva en vivo
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {spotlightPool.slice(0, 4).map((prod, idx) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSpotlightIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      idx === spotlightIdx % spotlightPool.length
                        ? 'bg-blue-600 text-white shadow'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {prod.shortName}
                  </button>
                ))}
              </div>
            </div>

            {activeProduct && (
              <>
                <div className="h-[270px] sm:h-[295px]">
                  <ProductMediaRenderer key={activeProduct.id} product={activeProduct} />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-[#090f1d]">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {activeProduct.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate">{activeProduct.impactMetric.label}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeProduct)}
                    className="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    Explorar sistema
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
