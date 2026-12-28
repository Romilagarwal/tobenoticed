'use client';

import { useEffect, useRef } from 'react';

export function DynamicBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let rafId = 0;
    let nextX = 50;
    let nextY = 30;

    const commit = () => {
      rafId = 0;
      node.style.setProperty('--mx', `${nextX.toFixed(1)}%`);
      node.style.setProperty('--my', `${nextY.toFixed(1)}%`);
    };

    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      if (event.clientY < rect.top - 120 || event.clientY > rect.bottom + 120) {
        return;
      }
      nextX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      nextY = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={
        {
          '--mx': '62%',
          '--my': '36%',
        } as React.CSSProperties
      }
    >
      <div className="bg-pixel-grid absolute inset-0 opacity-80" />

      <div
        className="animate-pulse-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at 88% 12%, rgba(47, 107, 255, 0.24), transparent 65%), radial-gradient(460px circle at 10% 88%, rgba(110, 168, 255, 0.14), transparent 68%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at var(--mx) var(--my), rgba(47, 107, 255, 0.22), transparent 62%)',
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, #0b0c12 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
