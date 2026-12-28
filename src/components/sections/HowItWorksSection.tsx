'use client';

import { useState } from 'react';
import { AUDIENCE_CARDS, HOW_IT_WORKS_STEPS } from '@/content/site';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { cn } from '@/lib/utils';

export function HowItWorksSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeAudienceIdx, setActiveAudienceIdx] = useState(0);

  const activeStep = HOW_IT_WORKS_STEPS[activeStepIdx] ?? HOW_IT_WORKS_STEPS[0];
  const activeAudience = AUDIENCE_CARDS[activeAudienceIdx] ?? AUDIENCE_CARDS[0];

  const activeExpression =
    activeStep.pose === 'reading'
      ? 'reading'
      : activeStep.pose === 'approves'
        ? 'approves'
        : 'talking';

  return (
    <section
      id="how-it-works"
      className="bg-ink text-offwhite py-20 sm:py-28 lg:py-32 border-t border-cap-grey/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-8">
            <SectionHeader
              eyebrow="How it works"
              lead="We look before we"
              accent="speak."
              description="No guessing, no recycled monthly packages. Three straight steps."
            />

            <div className="divide-y divide-cap-grey/15 border-y border-cap-grey/15">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-pressed={isActive}
                    className={cn(
                      'w-full text-left py-6 px-3 sm:px-4 transition-colors cursor-pointer flex items-start gap-5',
                      isActive ? 'bg-cap-navy' : 'hover:bg-cap-navy/45',
                    )}
                  >
                    <span className="stepped-box-sm shrink-0 bg-brand-blue px-2.5 py-1.5 text-xs font-semibold text-offwhite tabular-nums">
                      {item.step}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-offwhite">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-cap-grey leading-[1.45]">
                        {item.body}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-cap-navy border border-cap-grey/15 p-8 sm:p-10 text-center space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
              Step {activeStep.step} · saaz
            </span>
            <div className="h-[220px] sm:h-[240px] w-full flex items-end justify-center">
              {activeStep.pose === 'pointing-right' ? (
                <SaazSprite
                  kind="pose"
                  name="pointing-left"
                  variant="outlined"
                  className="h-full w-auto object-contain"
                />
              ) : (
                <SaazSprite
                  kind="expression"
                  name={activeExpression}
                  variant="outlined"
                  className="h-full w-auto object-contain"
                />
              )}
            </div>
            <p className="text-lg font-bold tracking-[-0.02em] text-offwhite">
              {activeStep.title}
            </p>
          </div>
        </div>

        <div className="pt-4 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
            Who this is built for
          </p>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Business type">
            {AUDIENCE_CARDS.map((card, idx) => {
              const isActive = idx === activeAudienceIdx;
              return (
                <button
                  key={card.group}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveAudienceIdx(idx)}
                  className={cn(
                    'stepped-box-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                    isActive
                      ? 'bg-brand-blue text-offwhite'
                      : 'bg-cap-navy text-cap-grey hover:text-offwhite',
                  )}
                >
                  {card.group}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-cap-grey/15 bg-cap-navy p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
                What you might be thinking
              </p>
              <p className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-offwhite leading-snug">
                {activeAudience.thought}
              </p>
            </div>
            <div className="space-y-2 md:border-l md:border-cap-grey/15 md:pl-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
                What we tell you
              </p>
              <p className="text-xl sm:text-2xl font-italic-accent text-offwhite leading-snug">
                {activeAudience.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
