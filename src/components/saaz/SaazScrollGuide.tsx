'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { SaazExpression } from '@/content/saaz';
import { SITE_CONFIG } from '@/content/site';
import { SaazSprite } from './SaazSprite';

export interface ScrollGuideCue {
  readonly sectionId: string;
  readonly expression: SaazExpression;
  readonly line: string;
}

interface SaazScrollGuideProps {
  cues: readonly ScrollGuideCue[];
}

export function SaazScrollGuide({ cues }: SaazScrollGuideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector('footer');
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity;
      const nearFooter = footerTop < window.innerHeight - 24;
      setIsVisible(window.scrollY > 420 && !nearFooter);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
  if (!activeCue || isDismissed || !isVisible) {
    return null;
  }

  return (
    <aside
      aria-label="saaz guide"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2"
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-cap-grey mb-1">
              saaz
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
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Collapse saaz note' : 'Open saaz note'}
          className="stepped-box-sm group relative flex items-center gap-2 bg-cap-navy border border-cap-grey/25 px-2.5 py-1.5 hover:border-brand-blue transition-colors cursor-pointer"
        >
          <span className="w-10 h-10 overflow-hidden block shrink-0">
            <SaazSprite
              kind="expression"
              name={activeCue.expression}
              variant="outlined"
              className="w-10"
            />
          </span>
          <span className="hidden sm:inline text-xs font-semibold text-offwhite pr-1">
            {isOpen ? 'Close' : 'saaz'}
          </span>
        </button>
      </div>
    </aside>
  );
}
