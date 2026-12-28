'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { SaazExpression } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';

interface RoastCase {
  readonly id: string;
  readonly excuse: string;
  readonly expression: SaazExpression;
  readonly verdict: string;
  readonly fix: string;
}

const ROAST_CASES: readonly RoastCase[] = [
  {
    id: 'later',
    excuse: "We'll post when we're ready",
    expression: 'eye-roll',
    verdict: 'Ready is a myth. Your competitors posted yesterday.',
    fix: 'Start with 4 clean photos and one pinned post showing what you sell and what it costs.',
  },
  {
    id: 'cousin',
    excuse: 'My cousin handles our Instagram',
    expression: 'side-eye',
    verdict: 'Love the family spirit. Hate the cramped template from 2019.',
    fix: 'Keep it simple: one product, clean light, readable words, zero clipart.',
  },
  {
    id: 'boost',
    excuse: 'We boosted a post once',
    expression: 'not-buying-it',
    verdict: 'You paid to show a blurry photo to strangers who scrolled right past.',
    fix: 'Fix the page people land on first — then spend money sending them there.',
  },
  {
    id: 'local',
    excuse: 'People already know us locally',
    expression: 'really',
    verdict: 'Great. The people three streets over still have no idea you exist.',
    fix: 'Turn that word-of-mouth trust into a page new customers find in five seconds.',
  },
  {
    id: 'product',
    excuse: 'Our product speaks for itself',
    expression: 'deadpan',
    verdict: 'It cannot talk if nobody makes it past the first swipe.',
    fix: 'Put the best photo first, state the price, and make WhatsApp one tap away.',
  },
];

export function SaazRoastSection() {
  const [selectedId, setSelectedId] = useState<string>(ROAST_CASES[0]?.id ?? 'later');
  const active =
    ROAST_CASES.find((item) => item.id === selectedId) ?? ROAST_CASES[0];

  if (!active) return null;

  return (
    <section
      id="roast"
      className="relative bg-ink-soft text-offwhite py-20 sm:py-28 border-b border-offwhite/10 overflow-hidden"
    >
      <div className="bg-pixel-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4 max-w-2xl">
            <SteppedLabel tone="blue">Interactive · Excuse detector</SteppedLabel>
            <h2 className="headline-tight text-[2.25rem] sm:text-5xl text-offwhite">
              Tap an excuse. Let saaz{' '}
              <span className="font-italic-accent font-normal text-electric-cyan">
                react.
              </span>
            </h2>
          </div>
          <p className="text-sm text-cap-grey max-w-xs">
            He roasts the excuse, never the business behind it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div
            className="lg:col-span-5 flex flex-col gap-2.5"
            role="tablist"
            aria-label="Common marketing excuses"
          >
            {ROAST_CASES.map((item) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    playSfx('pop');
                    setSelectedId(item.id);
                  }}
                  className={cn(
                    'group flex items-center justify-between gap-3 px-5 py-4 text-left border transition-all duration-150 cursor-pointer',
                    isActive
                      ? 'bg-brand-blue border-brand-blue text-offwhite shadow-[0_0_24px_rgba(47,107,255,0.35)]'
                      : 'glass-panel text-cap-grey hover:text-offwhite hover:border-electric-cyan/40',
                  )}
                >
                  <span className="text-sm sm:text-[15px] font-semibold leading-snug">
                    &ldquo;{item.excuse}&rdquo;
                  </span>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive
                        ? 'translate-x-0.5 text-offwhite'
                        : 'text-cap-grey/70 group-hover:translate-x-0.5 group-hover:text-offwhite',
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 glass-panel relative overflow-hidden p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl"
              style={{ background: 'rgba(47, 107, 255, 0.25)' }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3 border-b border-offwhite/10 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-cap-grey">
                saaz&apos;s verdict
              </span>
              <span className="stepped-box-sm bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-electric-cyan">
                {active.expression}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
              >
                <div className="sm:col-span-4 flex justify-center">
                  <div className="w-36 sm:w-40">
                    <SaazSprite
                      kind="expression"
                      name={active.expression}
                      variant="outlined"
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="sm:col-span-8 space-y-4">
                  <p className="headline-tight text-2xl sm:text-3xl text-offwhite">
                    &ldquo;{active.verdict}&rdquo;
                  </p>
                  <div className="border-l-2 border-brand-blue pl-4 space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cap-grey">
                      The actual fix
                    </p>
                    <p className="text-sm sm:text-base text-cap-grey leading-[1.5]">
                      {active.fix}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-offwhite/10 pt-5">
              <p className="text-xs text-cap-grey">
                Want saaz and Arjun to check your real page?
              </p>
              <SteppedButton href="/free-check-up" size="sm">
                Fix mine in 20 mins
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SteppedButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
