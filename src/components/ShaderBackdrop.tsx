import React, { Component, useEffect, useState } from 'react';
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
  const reduceMotion = usePrefersReducedMotion();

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
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ShaderErrorBoundary fallback={fallback}>
        {theme === 'dark' ? (
          <GrainGradient
            colors={['#0b1936', primaryColor, '#16356b', accentColor]}
            colorBack="#060a14"
            softness={0.78}
            intensity={0.34}
            noise={0.18}
            shape="corners"
            speed={reduceMotion ? 0 : 0.22}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <GrainGradient
            colors={['#dbeafe', '#e0f2fe', '#eef2ff']}
            colorBack="#f6f8fc"
            softness={0.85}
            intensity={0.28}
            noise={0.1}
            shape="corners"
            speed={reduceMotion ? 0 : 0.16}
            style={{ width: '100%', height: '100%' }}
          />
        )}
      </ShaderErrorBoundary>
      {/* Subtle scrim to guarantee >= 4.5:1 text contrast */}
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
  const reduceMotion = usePrefersReducedMotion();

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
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ShaderErrorBoundary fallback={fallback}>
        <MeshGradient
          colors={['#060d1f', '#0f2557', primaryColor, accentColor]}
          distortion={0.62}
          swirl={0.22}
          speed={reduceMotion ? 0 : 0.18}
          style={{ width: '100%', height: '100%' }}
        />
      </ShaderErrorBoundary>
      <div className="absolute inset-0 bg-[#060d1f]/55" />
    </div>
  );
}
