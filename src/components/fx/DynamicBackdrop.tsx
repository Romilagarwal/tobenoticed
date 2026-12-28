'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export function DynamicBackdrop() {
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.5 });
  const [hasPointer, setHasPointer] = useState(false);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (!hasPointer) setHasPointer(true);
      pointerX.set((event.clientX / window.innerWidth) * 100);
      pointerY.set((event.clientY / window.innerHeight) * 100);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [hasPointer, pointerX, pointerY]);

  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(47, 107, 255, 0.22), transparent 65%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="bg-pixel-grid absolute inset-0 opacity-80" />

      <div
        className="animate-pulse-glow absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(47, 107, 255, 0.34) 0%, rgba(47, 107, 255, 0.04) 65%, transparent 100%)',
        }}
      />

      <div
        className="animate-pulse-glow absolute bottom-10 -left-32 h-[340px] w-[340px] rounded-full blur-3xl"
        style={{
          animationDelay: '2.5s',
          background:
            'radial-gradient(circle, rgba(110, 168, 255, 0.20) 0%, transparent 70%)',
        }}
      />

      <motion.div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: spotlight,
          opacity: hasPointer ? 1 : 0.65,
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, #0b0c12 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
