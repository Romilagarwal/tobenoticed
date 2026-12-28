'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { SaazExpression } from '@/content/saaz';
import { SITE_CONFIG } from '@/content/site';
import { SaazSprite } from './SaazSprite';
import { playSfx } from '@/lib/sfx';

export interface ScrollGuideCue {
  readonly sectionId: string;
  readonly label: string;
  readonly expression: SaazExpression;
  readonly line: string;
}

interface SaazScrollGuideProps {
  cues: readonly ScrollGuideCue[];
}

export function SaazScrollGuide({ cues }: SaazScrollGuideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const footerEl = document.querySelector('footer');

    const observers: IntersectionObserver[] = [];

    if (heroEl) {
      const heroObs = new IntersectionObserver(
        ([entry]) => {
          setPastHero(!(entry?.isIntersecting ?? true));
        },
        { threshold: 0.25 },
      );
      heroObs.observe(heroEl);
      observers.push(heroObs);
    }

    if (footerEl) {
      const footerObs = new IntersectionObserver(
        ([entry]) => {
          setFooterVisible(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.05 },
      );
      footerObs.observe(footerEl);
      observers.push(footerObs);
    }

    return () => {
      for (const obs of observers) obs.disconnect();
    };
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
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [cues]);

  const activeCue = cues[activeIndex] ?? cues[0];
  if (!activeCue || isDismissed || !pastHero || footerVisible) {
    return null;
  }

  const jumpTo = (sectionId: string) => {
    playSfx('blip');
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav
        aria-label="saaz story rail"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2 glass-panel px-2 py-3"
      >
        <button
          type="button"
          onClick={() => {
            playSfx('pop');
            setIsOpen((prev) => !prev);
          }}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Collapse saaz note' : 'Open saaz note'}
          className="relative w-8 h-8 overflow-hidden mb-1 cursor-pointer"
        >
          <SaazSprite
            kind="expression"
            name={activeCue.expression}
            variant="outlined"
            className="w-8"
          />
        </button>
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key={activeCue.sectionId}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.16 }}
              className="stepped-box absolute right-14 top-0 w-56 bg-cap-navy border border-cap-grey/25 p-3.5 text-offwhite shadow-lg"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close saaz note"
                className="absolute top-2 right-2 text-cap-grey hover:text-offwhite cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-electric-cyan mb-1">
                saaz · {activeCue.label}
              </p>
              <p className="text-xs leading-[1.45] pr-3">{activeCue.line}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        {cues.map((cue, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={cue.sectionId}
              type="button"
              onClick={() => jumpTo(cue.sectionId)}
              title={cue.label}
              aria-label={`Jump to ${cue.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group relative flex h-4 w-4 items-center justify-center cursor-pointer"
            >
              <span
                className={
                  isActive
                    ? 'block h-2.5 w-2.5 bg-electric-cyan shadow-[0_0_10px_rgba(110,168,255,0.9)] transition-all'
                    : 'block h-1.5 w-1.5 bg-cap-grey/50 group-hover:bg-offwhite transition-all'
                }
              />
              <span className="pointer-events-none absolute right-6 whitespace-nowrap stepped-box-sm bg-ink border border-offwhite/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-offwhite opacity-0 group-hover:opacity-100 transition-opacity">
                {cue.label}
              </span>
            </button>
          );
        })}
      </nav>

      <aside
        aria-label="saaz guide"
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2 xl:hidden"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key={activeCue.sectionId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className="stepped-box relative w-60 bg-cap-navy border border-cap-grey/25 p-4 text-offwhite shadow-lg"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close saaz note"
                className="absolute top-2.5 right-2.5 text-cap-grey hover:text-offwhite cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-electric-cyan mb-1">
                saaz · {activeCue.label}
              </p>
              <p className="text-sm leading-[1.4] pr-4">{activeCue.line}</p>
              <Link
                href="/free-check-up"
                className="stepped-box-sm mt-3 inline-flex w-full items-center justify-center bg-brand-blue px-3 py-2 text-xs font-semibold text-offwhite hover:bg-brand-blue-hover transition-colors"
              >
                {SITE_CONFIG.primaryCtaLabel}
              </Link>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsDismissed(true)}
            aria-label="Hide saaz guide"
            className="hidden md:inline-flex h-6 w-6 items-center justify-center bg-ink/80 text-cap-grey hover:text-offwhite cursor-pointer"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('pop');
              setIsOpen((prev) => !prev);
            }}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Collapse saaz note' : 'Open saaz note'}
            className="stepped-box-sm group relative flex items-center gap-2 bg-cap-navy border border-cap-grey/25 px-2.5 py-1.5 hover:border-brand-blue transition-colors cursor-pointer"
          >
            <span className="w-9 h-9 overflow-hidden block shrink-0">
              <SaazSprite
                kind="expression"
                name={activeCue.expression}
                variant="outlined"
                className="w-9"
              />
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-offwhite pr-1">
              {isOpen ? 'Close' : 'saaz'}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
