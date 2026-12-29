'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = dotRef.current;
    const textNode = textRef.current;
    if (!node || !textNode) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    node.style.opacity = '1';

    let rafId = 0;
    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let currentLabel = '';

    const tick = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      node.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      const next = el?.dataset.cursor ?? '';
      if (next !== currentLabel) {
        currentLabel = next;
        textNode.textContent = next;
        if (next) {
          node.dataset.labeled = 'true';
        } else {
          delete node.dataset.labeled;
        }
      }
    };

    const onLeave = () => {
      mx = -100;
      my = -100;
      currentLabel = '';
      textNode.textContent = '';
      delete node.dataset.labeled;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed top-0 left-0 z-[110] h-3.5 w-3.5 rounded-full border-2 border-cobalt bg-cobalt/20 flex items-center justify-center transition-[width,height,background-color,border-radius,padding] duration-150 data-[labeled=true]:h-auto data-[labeled=true]:w-auto data-[labeled=true]:bg-cobalt data-[labeled=true]:px-3.5 data-[labeled=true]:py-1.5 data-[labeled=true]:shadow-lg"
    >
      <span
        ref={textRef}
        className="text-[10px] font-bold uppercase tracking-[0.1em] text-paper whitespace-nowrap"
      />
    </div>
  );
}
