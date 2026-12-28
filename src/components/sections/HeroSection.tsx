'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { SAAZ_ANIMATIONS } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { PixelEye } from '@/components/ui/PixelEye';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { DynamicBackdrop } from '@/components/fx/DynamicBackdrop';
import { isSfxEnabled, playSfx, setSfxEnabled } from '@/lib/sfx';
import { cn } from '@/lib/utils';

const HERO_MOODS = [
  {
    id: 'guide',
    label: 'Look first',
    kind: 'pose' as const,
    name: 'pointing-left' as const,
    mobileName: 'pointing-up' as const,
    line: "I'm saaz. I spot what's stopping people from buying.",
  },
  {
    id: 'side-eye',
    label: 'Bad ad',
    kind: 'animation' as const,
    name: 'side-eye' as const,
    mobileName: 'side-eye' as const,
    line: 'Nice ad. Which brand was it for?',
  },
  {
    id: 'blink',
    label: 'Idle',
    kind: 'animation' as const,
    name: 'blink' as const,
    mobileName: 'blink' as const,
    line: 'Your product is good. Your page just keeps it quiet.',
  },
  {
    id: 'approves',
    label: 'Good work',
    kind: 'animation' as const,
    name: 'approves' as const,
    mobileName: 'approves' as const,
    line: 'Clean photo. Clear price. Zero clutter. Finally.',
  },
] as const;

export function HeroSection() {
  const [moodIdx, setMoodIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(() => isSfxEnabled());
  const currentMood = HERO_MOODS[moodIdx] ?? HERO_MOODS[0];

  useEffect(() => {
    const preload = () => {
      for (const anim of Object.values(SAAZ_ANIMATIONS)) {
        const img = new window.Image();
        img.src = anim.src;
      }
    };
    const timer = window.setTimeout(preload, 300);
    return () => window.clearTimeout(timer);
  }, []);

  const cycleMood = () => {
    playSfx('pop');
    setMoodIdx((prev) => (prev + 1) % HERO_MOODS.length);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSfxEnabled(next);
  };

  return (
    <section
      id="hero"
      className="relative bg-ink text-offwhite overflow-hidden border-b border-offwhite/10"
    >
      <DynamicBackdrop />

      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none hidden lg:block absolute top-16 right-[46%] opacity-35"
      >
        <PixelEye size={24} tone="on-dark" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pt-10 pb-6 sm:px-6 md:pt-14 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-10">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="glass-panel stepped-box-sm inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-offwhite">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-cyan" />
              </span>
              Open for free 20-min check-ups
            </span>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Mute pixel sound effects' : 'Enable pixel sound effects'}
              className="glass-panel stepped-box-sm inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cap-grey hover:text-offwhite transition-colors cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-electric-cyan" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {soundOn ? 'SFX on' : 'SFX off'}
            </button>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="headline-tight text-[2.8rem] sm:text-6xl lg:text-[4.75rem] text-offwhite"
          >
            Your product is good. Let&apos;s get it{' '}
            <span className="font-italic-accent font-normal text-electric-cyan">
              noticed.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="max-w-lg text-base sm:text-lg text-cap-grey leading-[1.5]"
          >
            {SITE_CONFIG.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.14 }}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1"
          >
            <SteppedButton
              href="/free-check-up"
              size="lg"
              className="w-full sm:w-auto shadow-[0_0_32px_rgba(47,107,255,0.45)]"
            >
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
            <Link
              href="#roast"
              className="glass-panel stepped-box inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-offwhite hover:border-electric-cyan/60 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-electric-cyan" aria-hidden="true" />
              Test saaz
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="pt-2 space-y-2.5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cap-grey">
              Switch saaz&apos;s mood
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="saaz mood">
              {HERO_MOODS.map((mood, index) => {
                const active = index === moodIdx;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playSfx('blip');
                      setMoodIdx(index);
                    }}
                    className={cn(
                      'stepped-box-sm px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer',
                      active
                        ? 'bg-brand-blue text-offwhite shadow-[0_0_18px_rgba(47,107,255,0.45)]'
                        : 'glass-panel text-cap-grey hover:text-offwhite hover:border-offwhite/35',
                    )}
                  >
                    {mood.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <button
            type="button"
            onClick={cycleMood}
            aria-label="Tap saaz to cycle his reaction"
            className="group relative w-full max-w-[380px] glass-panel p-5 sm:p-6 pb-0 sm:pb-0 text-left cursor-pointer hover:border-electric-cyan/50 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-offwhite/10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cap-grey">
                saaz · live host
              </span>
              <span className="stepped-box-sm bg-brand-blue px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-offwhite group-hover:bg-brand-blue-hover transition-colors">
                Tap him
              </span>
            </div>

            <div className="pt-3 min-h-[3.2rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentMood.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="text-sm sm:text-[15px] font-semibold text-offwhite leading-[1.4]"
                >
                  &ldquo;{currentMood.line}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="relative mt-2 h-[290px] sm:h-[330px] flex items-end justify-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-0 h-36 rounded-full blur-2xl"
                style={{ background: 'rgba(47, 107, 255, 0.28)' }}
              />

              <div className="relative z-10 flex h-full w-full items-end justify-center transition-transform duration-200 group-hover:-translate-y-1">
                {currentMood.kind === 'pose' ? (
                  <>
                    <div className="lg:hidden h-full flex items-end">
                      <SaazSprite
                        kind="pose"
                        name="pointing-up"
                        variant="outlined"
                        priority
                        alt="saaz pointing up"
                        className="h-[270px] sm:h-[300px] w-auto object-contain"
                      />
                    </div>
                    <div className="hidden lg:flex h-full items-end">
                      <SaazSprite
                        kind="pose"
                        name="pointing-left"
                        variant="outlined"
                        priority
                        alt="saaz pointing left at the headline"
                        className="h-[310px] w-auto object-contain"
                      />
                    </div>
                  </>
                ) : (
                  <SaazSprite
                    kind="animation"
                    name={currentMood.name}
                    priority
                    alt={`saaz ${currentMood.name} animation`}
                    className="h-[250px] sm:h-[280px] w-auto object-contain"
                  />
                )}
              </div>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
