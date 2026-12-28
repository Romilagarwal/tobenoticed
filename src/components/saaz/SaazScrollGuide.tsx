'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUp, Minimize2, X } from 'lucide-react';
import type { SaazAnimation, SaazExpression } from '@/content/saaz';
import { SaazSprite } from './SaazSprite';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';

export interface ScrollGuideCue {
  readonly sectionId: string;
  readonly label: string;
  readonly expression: SaazExpression;
  readonly animation?: SaazAnimation;
  readonly line: string;
}

interface SaazScrollGuideProps {
  cues: readonly ScrollGuideCue[];
}

export function SaazScrollGuide({ cues }: SaazScrollGuideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [footerVisible, setFooterVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const { scrollYProgress } = useScroll();
  const railAvatarY = useTransform(scrollYProgress, [0, 1], ['0%', '88%']);

  useEffect(() => {
    const footerEl = document.querySelector('footer');
    if (!footerEl) return;

    const footerObs = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 },
    );
    footerObs.observe(footerEl);
    return () => footerObs.disconnect();
  }, []);

  useEffect(() => {
    if (cues.length === 0) return;

    const elements = cues
      .map((cue) => document.getElementById(cue.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const top = visible[0];
        if (!top) return;

        const nextIdx = cues.findIndex((cue) => cue.sectionId === top.target.id);
        if (nextIdx >= 0) {
          setActiveIndex(nextIdx);
        }
      },
      {
        rootMargin: '-22% 0px -38% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [cues]);

  const activeCue = cues[activeIndex] ?? cues[0];
  if (!activeCue || isDismissed || footerVisible) {
    return null;
  }

  const jumpToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(cues.length - 1, index));
    const targetCue = cues[clamped];
    if (!targetCue) return;
    playSfx('blip');
    setActiveIndex(clamped);
    document
      .getElementById(targetCue.sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === cues.length - 1;
  const totalLabel = String(cues.length).padStart(2, '0');
  const currentLabel = String(activeIndex + 1).padStart(2, '0');

  return (
    <>
      <nav
        aria-label="saaz tour track"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 h-72 w-9 flex-col items-center justify-between py-2 glass-panel"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-[2px] bg-offwhite/12"
        />

        <motion.div
          style={{ top: railAvatarY }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 w-7 h-7 overflow-hidden rounded-sm bg-ink border border-electric-cyan/70"
        >
          <SaazSprite
            kind="expression"
            name={activeCue.expression}
            variant="outlined"
            className="w-7"
          />
        </motion.div>

        {cues.map((cue, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={cue.sectionId}
              type="button"
              onClick={() => jumpToIndex(idx)}
              title={cue.label}
              aria-label={`Jump to ${cue.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group relative z-10 flex h-4 w-4 items-center justify-center cursor-pointer"
            >
              <span
                className={cn(
                  'block transition-all',
                  isActive
                    ? 'h-2 w-2 bg-electric-cyan'
                    : 'h-1.5 w-1.5 bg-cap-grey/40 group-hover:bg-offwhite',
                )}
              />
              <span className="pointer-events-none absolute right-8 whitespace-nowrap stepped-box-sm bg-ink border border-offwhite/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-offwhite opacity-0 group-hover:opacity-100 transition-opacity">
                {cue.label}
              </span>
            </button>
          );
        })}
      </nav>

      <aside
        aria-label="saaz live tour guide"
        className="fixed bottom-[76px] right-3 left-3 md:left-auto md:bottom-5 md:right-5 z-40 flex justify-end pointer-events-none"
      >
        <AnimatePresence mode="wait">
          {isMinimized ? (
            <motion.button
              key="minimized"
              type="button"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.14 }}
              onClick={() => {
                playSfx('pop');
                setIsMinimized(false);
              }}
              className="pointer-events-auto stepped-box-sm glass-panel flex items-center gap-2 px-3 py-1.5 hover:border-electric-cyan/60 transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 overflow-hidden block shrink-0">
                <SaazSprite
                  kind="expression"
                  name={activeCue.expression}
                  variant="outlined"
                  className="w-8"
                />
              </span>
              <span className="text-xs font-semibold text-offwhite">
                Tour · {currentLabel}/{totalLabel}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto w-full md:w-[348px] glass-panel border border-offwhite/15 shadow-[0_18px_50px_rgba(0,0,0,0.55)] p-3 flex items-center gap-3"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 overflow-hidden bg-ink border border-offwhite/12 flex items-end justify-center">
                {activeCue.animation ? (
                  <SaazSprite
                    kind="animation"
                    name={activeCue.animation}
                    className="w-full"
                  />
                ) : (
                  <SaazSprite
                    kind="expression"
                    name={activeCue.expression}
                    variant="outlined"
                    className="w-full"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-electric-cyan truncate">
                    {currentLabel}/{totalLabel} · {activeCue.label}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsMinimized(true)}
                      aria-label="Minimize tour guide"
                      className="text-cap-grey/75 hover:text-offwhite p-0.5 cursor-pointer"
                    >
                      <Minimize2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsDismissed(true)}
                      aria-label="Close tour guide"
                      className="text-cap-grey/75 hover:text-offwhite p-0.5 cursor-pointer"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] font-medium text-offwhite leading-[1.35] line-clamp-2">
                  {activeCue.line}
                </p>

                <div className="flex items-center gap-1.5 pt-0.5">
                  <button
                    type="button"
                    disabled={isFirst}
                    onClick={() => jumpToIndex(activeIndex - 1)}
                    aria-label="Previous stop"
                    className="stepped-box-sm inline-flex items-center justify-center bg-ink border border-offwhite/15 px-2 py-1 text-[10px] font-semibold text-cap-grey hover:text-offwhite disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={isLast}
                    onClick={() => jumpToIndex(activeIndex + 1)}
                    className="stepped-box-sm inline-flex flex-1 items-center justify-center gap-1 bg-brand-blue px-2.5 py-1 text-[11px] font-semibold text-offwhite hover:bg-brand-blue-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {isLast ? 'End of tour' : `Next: ${cues[activeIndex + 1]?.label ?? 'Next'}`}
                    {!isLast ? <ArrowDown className="h-3 w-3" aria-hidden="true" /> : null}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </>
  );
}
