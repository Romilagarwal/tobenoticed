'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface DraggableStickerProps {
  children: ReactNode;
  className?: string;
  baseRotate?: number;
}

export function DraggableSticker({
  children,
  className,
  baseRotate = 0,
}: DraggableStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const origin = useRef<{ x: number; y: number; startX: number; startY: number }>({
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
  });
  const dragging = useRef(false);

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    dragging.current = true;
    node.setPointerCapture(event.pointerId);
    origin.current = {
      x: Number(gsap.getProperty(node, 'x')) || 0,
      y: Number(gsap.getProperty(node, 'y')) || 0,
      startX: event.clientX,
      startY: event.clientY,
    };
    gsap.to(node, { scale: 1.1, rotation: baseRotate + 4, duration: 0.14 });
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !ref.current) return;
    const dx = event.clientX - origin.current.startX;
    const dy = event.clientY - origin.current.startY;
    gsap.set(ref.current, {
      x: origin.current.x + dx,
      y: origin.current.y + dy,
    });
  };

  const onUp = () => {
    if (!dragging.current || !ref.current) return;
    dragging.current = false;
    gsap.to(ref.current, {
      scale: 1,
      rotation: baseRotate,
      duration: 0.45,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  return (
    <div
      ref={ref}
      data-cursor="DRAG"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ transform: `rotate(${baseRotate}deg)` }}
      className={cn(
        'touch-none select-none cursor-grab active:cursor-grabbing will-change-transform',
        className,
      )}
    >
      {children}
    </div>
  );
}
