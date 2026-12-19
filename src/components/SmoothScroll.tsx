import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { gsap, ScrollTrigger } from '../lib/gsap';

function ScrollTriggerSync({ locked }: { locked: boolean }) {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, locked]);

  return null;
}

export function SmoothScroll({
  locked = false,
  children,
}: {
  locked?: boolean;
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.16,
        wheelMultiplier: 1.2,
        anchors: { offset: -72 },
        allowNestedScroll: true,
        respectReducedMotion: true,
      }}
    >
      <ScrollTriggerSync locked={locked} />
      {children}
    </ReactLenis>
  );
}
