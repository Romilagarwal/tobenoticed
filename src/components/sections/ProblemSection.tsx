'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SAAZ_LINES } from '@/content/saaz';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { cn } from '@/lib/utils';

type ViewMode = 'blurred' | 'clear';

export function ProblemSection() {
  const [mode, setMode] = useState<ViewMode>('blurred');
  const isClear = mode === 'clear';

  return (
    <section
      id="problem"
      className="relative bg-brand-blue text-offwhite py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <SteppedLabel tone="ink">The problem</SteppedLabel>
            <h2 className="headline-tight text-[2.5rem] sm:text-5xl lg:text-6xl text-offwhite">
              You just scrolled past an ad. What was it{' '}
              <span className="font-italic-accent font-normal">for?</span>
            </h2>
            <p className="text-base sm:text-lg text-offwhite/90 max-w-md leading-[1.45]">
              Take your time. Good products get scrolled past every day because the
              first thing people see does not stop them.
            </p>

            <div className="inline-flex bg-ink p-1 stepped-box-sm" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={!isClear}
                onClick={() => setMode('blurred')}
                className={cn(
                  'stepped-box-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                  !isClear
                    ? 'bg-offwhite text-ink'
                    : 'text-cap-grey hover:text-offwhite',
                )}
              >
                What people scroll past
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isClear}
                onClick={() => setMode('clear')}
                className={cn(
                  'stepped-box-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                  isClear
                    ? 'bg-offwhite text-ink'
                    : 'text-cap-grey hover:text-offwhite',
                )}
              >
                After we look first
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="w-20 sm:w-24 shrink-0">
                <SaazSprite
                  kind="expression"
                  name={isClear ? 'approves' : 'side-eye'}
                  variant="outlined"
                  className="w-full"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-offwhite/80">
                  saaz
                </p>
                <p className="text-sm sm:text-base font-medium leading-[1.4] max-w-xs">
                  {isClear ? 'Now I actually know what you sell.' : SAAZ_LINES.problem}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setMode(isClear ? 'blurred' : 'clear')}
              aria-label={
                isClear
                  ? 'Show the blurred ad example'
                  : 'Show what happens after fixing the page'
              }
              className="group relative block w-full text-left bg-ink p-5 sm:p-7 cursor-pointer border border-offwhite/20 shadow-[0_24px_60px_rgba(11,12,18,0.45)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-offwhite"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
                  Sample ad · tap to compare
                </span>
                <SteppedLabel tone={isClear ? 'blue' : 'offwhite'}>
                  {isClear ? 'Clear' : 'Forgotten'}
                </SteppedLabel>
              </div>

              <div className="relative aspect-[16/11] w-full overflow-hidden bg-cap-navy border border-offwhite/15 flex items-center justify-center p-6">
                <AnimatePresence mode="wait">
                  {!isClear ? (
                    <motion.div
                      key="blurred"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="absolute inset-0"
                    >
                      <div
                        className="h-full w-full"
                        style={{
                          background:
                            'radial-gradient(circle at 22% 35%, #e3a06b 0%, transparent 45%), radial-gradient(circle at 75% 28%, #d3d3d2 0%, transparent 42%), radial-gradient(circle at 55% 80%, #2f6bff 0%, transparent 50%), linear-gradient(135deg, #161b28 0%, #4e505a 50%, #0b0c12 100%)',
                          filter: 'blur(18px)',
                          transform: 'scale(1.12)',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="animate-scan-line pointer-events-none absolute inset-x-0 h-16"
                        style={{
                          background:
                            'linear-gradient(to bottom, transparent, rgba(255,255,255,0.18), transparent)',
                        }}
                      />
                      <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                        <span className="stepped-box-sm inline-block bg-brand-blue px-4 py-2 text-xs sm:text-sm font-semibold text-offwhite">
                          The ad, as you remember it
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="clear"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full flex flex-col justify-between bg-offwhite text-ink p-5 sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-soft-ink">
                          Sample layout
                        </span>
                        <span className="stepped-box-sm bg-brand-blue px-2.5 py-1 text-[11px] font-semibold text-offwhite">
                          One clear offer
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <p className="headline-tight text-2xl sm:text-3xl text-ink">
                          One product. Clear price.
                        </p>
                        <p className="text-xs sm:text-sm text-soft-ink leading-[1.4]">
                          Clean light, plain words, and one tap to message on WhatsApp.
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-ink/15 pt-3 text-xs font-semibold text-ink">
                        <span>No competing clutter</span>
                        <span className="text-brand-blue">Ready to buy →</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-5 text-sm sm:text-base font-bold text-offwhite leading-snug">
                {isClear
                  ? 'Fix the first thing people see before spending more on ads.'
                  : 'It was probably a good product, too.'}
              </p>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
