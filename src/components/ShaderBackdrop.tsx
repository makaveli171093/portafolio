import React, { Component, useEffect, useRef, useState } from 'react';
import { GrainGradient, MeshGradient } from '@paper-design/shaders-react';
import type { ThemeMode } from '../context/SiteDataContext';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

function useInViewport(ref: React.RefObject<HTMLDivElement | null>): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

class ShaderErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function HeroShaderBackdrop({
  theme,
  primaryColor,
  accentColor,
}: {
  theme: ThemeMode;
  primaryColor: string;
  accentColor: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInViewport(wrapRef);
  const activeSpeed = inView && !reduceMotion ? (theme === 'dark' ? 0.2 : 0.14) : 0;

  const fallback = (
    <div
      className="h-full w-full"
      style={{
        background:
          theme === 'dark'
            ? 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.22), #060a14 70%)'
            : 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.12), #f6f8fc 72%)',
      }}
    />
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ShaderErrorBoundary fallback={fallback}>
        {theme === 'dark' ? (
          <GrainGradient
            colors={['#0b1936', primaryColor, '#16356b', accentColor]}
            colorBack="#060a14"
            softness={0.78}
            intensity={0.32}
            noise={0.16}
            shape="corners"
            speed={activeSpeed}
            minPixelRatio={1}
            maxPixelCount={960 * 540}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <GrainGradient
            colors={['#dbeafe', '#e0f2fe', '#eef2ff']}
            colorBack="#f6f8fc"
            softness={0.85}
            intensity={0.26}
            noise={0.08}
            shape="corners"
            speed={activeSpeed}
            minPixelRatio={1}
            maxPixelCount={960 * 540}
            style={{ width: '100%', height: '100%' }}
          />
        )}
      </ShaderErrorBoundary>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f8fc] dark:to-[#060a14]" />
    </div>
  );
}

export function CtaShaderBackdrop({
  primaryColor,
  accentColor,
}: {
  primaryColor: string;
  accentColor: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInViewport(wrapRef);

  const fallback = (
    <div
      className="h-full w-full"
      style={{
        background: `linear-gradient(135deg, #071226 0%, ${primaryColor} 100%)`,
      }}
    />
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ShaderErrorBoundary fallback={fallback}>
        <MeshGradient
          colors={['#060d1f', '#0f2557', primaryColor, accentColor]}
          distortion={0.6}
          swirl={0.2}
          speed={inView && !reduceMotion ? 0.16 : 0}
          minPixelRatio={1}
          maxPixelCount={800 * 450}
          style={{ width: '100%', height: '100%' }}
        />
      </ShaderErrorBoundary>
      <div className="absolute inset-0 bg-[#060d1f]/55" />
    </div>
  );
}
