'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SaazSprite } from '@/components/saaz/SaazSprite';

gsap.registerPlugin(ScrollTrigger);

export function ScrollPastScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-left',
        { xPercent: -10 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        '.kinetic-right',
        { xPercent: 10 },
        {
          xPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );

      gsap.from('.scroll-copy-in', {
        x: -56,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.scroll-ad-stage',
          start: 'top 78%',
        },
      });

      gsap.from('.scroll-ad-card', {
        x: 72,
        y: 60,
        rotate: 6,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.scroll-ad-stage',
          start: 'top 78%',
        },
      });

      gsap.from('.exactly-stamp', {
        scale: 0.65,
        rotation: -6,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.9)',
        scrollTrigger: {
          trigger: '.scroll-ad-stage',
          start: 'top 66%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="bg-paper text-ink overflow-x-clip border-t border-line"
    >
      <div className="kinetic-wrap py-16 sm:py-24 lg:py-28 space-y-2 sm:space-y-3 select-none">
        <p className="kinetic-left font-display text-[13vw] sm:text-[10vw] lg:text-[8.5vw] leading-[0.88] tracking-[-0.025em] text-ink whitespace-nowrap px-4 sm:px-8">
          Good products
        </p>
        <p className="kinetic-right font-display italic text-[13vw] sm:text-[10vw] lg:text-[8.5vw] leading-[0.88] tracking-[-0.025em] text-cobalt text-right whitespace-nowrap px-4 sm:px-8">
          lose to louder
        </p>
        <p className="kinetic-left font-display text-[13vw] sm:text-[10vw] lg:text-[8.5vw] leading-[0.88] tracking-[-0.025em] text-ink whitespace-nowrap px-4 sm:px-8">
          ones every day.
        </p>
      </div>

      <div className="scroll-ad-stage bg-ink text-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="scroll-copy-in text-xs font-bold uppercase tracking-[0.14em] text-paper/65">
              The scroll-past
            </p>
            <h2 className="scroll-copy-in font-display text-4xl sm:text-6xl leading-[0.98] text-paper">
              You just scrolled past an ad. What was it{' '}
              <span className="italic text-sky">for?</span>
            </h2>
            <p className="exactly-stamp font-display italic text-6xl sm:text-7xl lg:text-8xl leading-none text-cobalt pt-1 inline-block">
              Exactly.
            </p>
            <p className="scroll-copy-in text-base sm:text-lg text-paper/80 max-w-md leading-[1.5]">
              It was probably a good product too. We built this agency around one rule:
              look properly before anything is made, so being good is enough.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="scroll-ad-card relative w-full max-w-[440px]">
              <div className="rounded-[1.75rem] overflow-hidden border border-paper/15 bg-ink-soft p-4 sm:p-5">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl">
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 20% 35%, #f59e0b 0%, transparent 45%), radial-gradient(circle at 75% 25%, #ec4899 0%, transparent 42%), radial-gradient(circle at 50% 80%, #2a5fd8 0%, transparent 50%), linear-gradient(135deg, #1e293b 0%, #334155 50%, #0f172a 100%)',
                      filter: 'blur(18px)',
                      transform: 'scale(1.15)',
                    }}
                  />
                  <div className="absolute inset-x-4 bottom-4">
                    <span className="stepped-pill inline-block bg-cobalt px-4 py-2 text-xs sm:text-sm font-bold text-paper">
                      The ad, as you remember it
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="w-16 sm:w-20 shrink-0">
                    <SaazSprite
                      kind="expression"
                      name="side-eye"
                      variant="outlined"
                      alt="saaz giving side-eye"
                      className="w-full"
                    />
                  </div>
                  <p className="text-sm text-paper/90 leading-[1.4]">
                    &ldquo;Nice ad. Which brand was it for?&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
