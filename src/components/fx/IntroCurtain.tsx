'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PixelEye } from '@/components/ui/PixelEye';

export function IntroCurtain() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    const skip = () => {
      node.style.display = 'none';
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      skip();
      return;
    }
    try {
      if (window.sessionStorage.getItem('tbn_v4_intro') === '1') {
        skip();
        return;
      }
      window.sessionStorage.setItem('tbn_v4_intro', '1');
    } catch {
      // sessionStorage blocked — play intro once
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: skip });

      tl.fromTo(
        '.curtain-eye',
        { scaleY: 0.12, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.34, ease: 'power3.out' },
      )
        .to('.curtain-eye', {
          scaleY: 0.1,
          duration: 0.1,
          ease: 'power2.in',
          delay: 0.2,
        })
        .to('.curtain-eye', { scaleY: 1, duration: 0.14, ease: 'power2.out' })
        .to('.curtain-label', { opacity: 0, y: -12, duration: 0.2, delay: 0.16 })
        .to(node, { yPercent: -100, duration: 0.62, ease: 'power4.inOut' }, '-=0.1');
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-6 bg-cobalt text-paper"
    >
      <div className="curtain-eye origin-center">
        <PixelEye size={96} tone="on-cobalt" trackPointer={false} />
      </div>
      <p className="curtain-label text-xs font-bold uppercase tracking-[0.22em] text-paper/90">
        Looking properly…
      </p>
    </div>
  );
}
