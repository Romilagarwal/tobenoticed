'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import type { SaazExpression } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { buildWhatsAppUrl, cn } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';
import { playSfx } from '@/lib/sfx';

const BUSINESS_TYPES = [
  'Fashion brand',
  'Food & cafe',
  'Online shop',
  'Family business',
  'Creator',
] as const;

const AUDIT_CHECKS = [
  {
    id: 'photo',
    label: 'My best product photo is the very first one people see',
    missingFix: 'Put your sharpest single-product photo first.',
  },
  {
    id: 'price',
    label: 'A stranger can see what it costs in under 5 seconds',
    missingFix: 'Make prices obvious so people stop DMing just to ask.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp replies go out fast — even after closing time',
    missingFix: 'Automate basic replies, timings, and follow-ups.',
  },
  {
    id: 'active',
    label: 'Our page looks active and updated this month',
    missingFix: 'Keep a steady monthly rhythm instead of disappearing.',
  },
] as const;

function getVerdict(score: number): {
  expression: SaazExpression;
  headline: string;
  subline: string;
} {
  if (score === 4) {
    return {
      expression: 'approves',
      headline: 'Solid setup. Rare.',
      subline: 'You already nail the basics. Now it is about reaching more buyers.',
    };
  }
  if (score === 3) {
    return {
      expression: 'reading',
      headline: 'Almost there. One leak.',
      subline: 'Fix the single missing piece below before spending more on ads.',
    };
  }
  if (score === 2) {
    return {
      expression: 'side-eye',
      headline: 'Half the buyers are walking out.',
      subline: 'Your product might be great — two gaps are making people hesitate.',
    };
  }
  return {
    expression: 'eye-roll',
    headline: 'We found the leak.',
    subline: 'No stress. Most good businesses score here before fixing the first screen.',
  };
}

export function SaazAuditGame() {
  const [bizType, setBizType] = useState<(typeof BUSINESS_TYPES)[number]>('Online shop');
  const [checkedIds, setCheckedIds] = useState<string[]>(['photo']);
  const [copied, setCopied] = useState(false);

  const score = checkedIds.length;
  const verdict = getVerdict(score);
  const missingChecks = AUDIT_CHECKS.filter((item) => !checkedIds.includes(item.id));

  const toggleCheck = (id: string) => {
    playSfx('pop');
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setCopied(false);
  };

  const resetChecks = () => {
    playSfx('blip');
    setCheckedIds([]);
    setCopied(false);
  };

  const summaryText = `tobenoticed 15-sec check (${bizType}): ${score}/4 ready.${
    missingChecks.length > 0
      ? ` Missing: ${missingChecks.map((m) => m.missingFix).join(' ')}`
      : ' All basics checked.'
  }`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      playSfx('chime');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="page-check"
      className="relative bg-ink text-offwhite py-20 sm:py-28 border-b border-offwhite/10 overflow-hidden"
    >
      <div className="bg-pixel-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4 max-w-2xl">
            <SteppedLabel tone="blue">15-second self-check</SteppedLabel>
            <h2 className="headline-tight text-[2.25rem] sm:text-5xl text-offwhite">
              Score your own page with{' '}
              <span className="font-italic-accent font-normal text-electric-cyan">
                saaz.
              </span>
            </h2>
          </div>
          <p className="text-sm text-cap-grey max-w-xs">
            Tap what is already true. saaz flags what is quietly losing sales.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cap-grey">
                1. What kind of business?
              </p>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_TYPES.map((type) => {
                  const active = type === bizType;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        playSfx('blip');
                        setBizType(type);
                      }}
                      className={cn(
                        'stepped-box-sm px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
                        active
                          ? 'bg-brand-blue text-offwhite'
                          : 'bg-ink text-cap-grey border border-offwhite/15 hover:text-offwhite',
                      )}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cap-grey">
                  2. Tick what is true today
                </p>
                <button
                  type="button"
                  onClick={resetChecks}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cap-grey hover:text-offwhite cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <div className="space-y-2.5">
                {AUDIT_CHECKS.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleCheck(item.id)}
                      className={cn(
                        'w-full flex items-center gap-4 px-4 py-3.5 text-left border transition-colors cursor-pointer',
                        isChecked
                          ? 'bg-brand-blue/20 border-electric-cyan/60 text-offwhite'
                          : 'bg-ink/70 border-offwhite/12 text-cap-grey hover:border-offwhite/35 hover:text-offwhite',
                      )}
                    >
                      <span
                        className={cn(
                          'stepped-box-sm flex h-6 w-6 shrink-0 items-center justify-center transition-colors',
                          isChecked
                            ? 'bg-brand-blue text-offwhite'
                            : 'bg-cap-navy border border-offwhite/25',
                        )}
                      >
                        {isChecked ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : null}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium leading-snug">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(47,107,255,0.28) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3 border-b border-offwhite/12 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-cap-grey">
                {bizType}
              </span>
              <span className="stepped-box-sm bg-brand-blue px-2.5 py-1 text-xs font-bold text-offwhite tabular-nums">
                {score} / 4
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${score}-${verdict.expression}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="relative z-10 space-y-4 text-center"
              >
                <div className="w-32 sm:w-36 mx-auto">
                  <SaazSprite
                    kind="expression"
                    name={verdict.expression}
                    variant="outlined"
                    className="w-full"
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="headline-tight text-2xl sm:text-3xl text-offwhite">
                    {verdict.headline}
                  </h3>
                  <p className="text-sm text-cap-grey leading-[1.45]">
                    {verdict.subline}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {missingChecks.length > 0 ? (
              <ul className="relative z-10 space-y-1.5 border-t border-offwhite/12 pt-4 text-left text-xs sm:text-sm text-cap-grey">
                {missingChecks.slice(0, 2).map((item) => (
                  <li key={item.id} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-electric-cyan" />
                    <span>{item.missingFix}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="relative z-10 flex flex-col gap-2.5">
              <SteppedButton
                href={buildWhatsAppUrl(
                  `Hi Arjun, I ran the 15-sec check on tobenoticed: ${summaryText}`,
                )}
                external
                onClick={() => trackCheckup('whatsapp', 'audit-game')}
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send my score to Arjun
              </SteppedButton>
              <button
                type="button"
                onClick={handleCopy}
                className="stepped-box-sm inline-flex w-full items-center justify-center gap-1.5 border border-offwhite/15 bg-ink px-4 py-2 text-xs font-semibold text-cap-grey hover:text-offwhite hover:border-offwhite/35 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-electric-cyan" aria-hidden="true" />
                    Copied result
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy result
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
