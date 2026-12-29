'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface PixelEyeProps {
  className?: string;
  size?: number;
  tone?: 'on-light' | 'on-cobalt' | 'on-dark';
  trackPointer?: boolean;
}

export function PixelEye({
  className,
  size = 28,
  tone = 'on-light',
  trackPointer = true,
}: PixelEyeProps) {
  const eyeRef = useRef<SVGSVGElement>(null);
  const pupilRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!trackPointer) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const render = () => {
      rafId = 0;
      if (pupilRef.current) {
        pupilRef.current.style.transform = `translate(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px)`;
      }
    };

    const onMove = (event: MouseEvent) => {
      const svg = eyeRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(event.clientY - cy, event.clientX - cx);
      const dist = Math.min(1, Math.hypot(event.clientX - cx, event.clientY - cy) / 260);
      targetX = Math.cos(angle) * dist * 1.4;
      targetY = Math.sin(angle) * dist * 0.9;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [trackPointer]);

  const outline = tone === 'on-light' ? '#0D0F16' : '#0D0F16';
  const sclera = '#FFFFFF';
  const iris = tone === 'on-cobalt' ? '#1D46B3' : '#2A5FD8';

  return (
    <svg
      ref={eyeRef}
      width={size}
      height={Math.round(size * (10 / 12))}
      viewBox="0 0 12 10"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('shrink-0', className)}
    >
      <rect x="3" y="0" width="6" height="1" fill={outline} />
      <rect x="1" y="1" width="2" height="1" fill={outline} />
      <rect x="9" y="1" width="2" height="1" fill={outline} />
      <rect x="0" y="2" width="1" height="6" fill={outline} />
      <rect x="11" y="2" width="1" height="6" fill={outline} />
      <rect x="1" y="8" width="2" height="1" fill={outline} />
      <rect x="9" y="8" width="2" height="1" fill={outline} />
      <rect x="3" y="9" width="6" height="1" fill={outline} />

      <rect x="3" y="1" width="6" height="8" fill={sclera} />
      <rect x="1" y="2" width="10" height="6" fill={sclera} />

      <g ref={pupilRef} style={{ transition: 'transform 60ms linear' }}>
        <rect x="4" y="3" width="4" height="4" fill={iris} />
        <rect x="5" y="4" width="2" height="2" fill={outline} />
      </g>
    </svg>
  );
}
