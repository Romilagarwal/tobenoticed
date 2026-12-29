'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { PixelEye } from '@/components/ui/PixelEye';

gsap.registerPlugin(ScrollTrigger);

const NOISE_POSTERS = [
  {
    id: 'ad-1',
    className:
      'top-[8%] left-[3%] sm:left-[7%] w-[210px] sm:w-[270px] bg-[#1e0b2e] border-[#ff3d81] text-white',
    badge: 'LIMITED OFFER',
    headline: 'FLAT 90% OFF!!!',
    sub: 'Only today · buy right now',
    accent: 'bg-[#ff3d81] text-white',
  },
  {
    id: 'ad-2',
    className:
      'top-[11%] right-[3%] sm:right-[7%] w-[200px] sm:w-[260px] bg-[#2a1204] border-[#ff6b2c] text-white',
    badge: 'ENDS IN 00:12',
    headline: 'DON’T MISS OUT',
    sub: 'Tap fast · hurry up · act now',
    accent: 'bg-[#ff6b2c] text-white',
  },
  {
    id: 'ad-3',
    className:
      'bottom-[13%] left-[4%] sm:left-[10%] w-[210px] sm:w-[270px] bg-[#0f2419] border-[#25d366] text-white',
    badge: 'MEGA SALE',
    headline: 'BUY 1 GET 5 FREE',
    sub: 'Best deal ever · trust us',
    accent: 'bg-[#25d366] text-[#0b1f14]',
  },
  {
    id: 'ad-4',
    className:
      'bottom-[11%] right-[4%] sm:right-[9%] w-[215px] sm:w-[280px] bg-[#191c2b] border-[#a855f7] text-white',
    badge: 'SPONSORED',
    headline: 'STOP SCROLLING!',
    sub: 'Everyone is buying this today',
    accent: 'bg-[#a855f7] text-white',
  },
] as const;

export function ScrollPastScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.set('.sp-act2-layer', { autoAlpha: 0 });
      gsap.set('.sp-act3-layer', { autoAlpha: 0 });
      gsap.set('.sp-quiet-card', { scale: 0.72, autoAlpha: 0, y: 40 });
      gsap.set('.sp-noise-1', { xPercent: -140, yPercent: -120, rotation: -32, scale: 0.8 });
      gsap.set('.sp-noise-2', { xPercent: 140, yPercent: -110, rotation: 34, scale: 0.8 });
      gsap.set('.sp-noise-3', { xPercent: -140, yPercent: 120, rotation: 26, scale: 0.8 });
      gsap.set('.sp-noise-4', { xPercent: 140, yPercent: 120, rotation: -28, scale: 0.8 });
      gsap.set('.sp-exactly', { scale: 2.35, autoAlpha: 0, rotation: -6 });
      gsap.set('.sp-saaz-pop', { yPercent: 115, autoAlpha: 0, rotation: 5 });
      gsap.set('.sp-act3-text', { y: 44, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
          },
        },
      });

      tl.fromTo(
        '.sp-line-1',
        { xPercent: -8, skewX: 6 },
        { xPercent: 10, skewX: -4, duration: 1.0, ease: 'none' },
        0,
      )
        .fromTo(
          '.sp-line-2',
          { xPercent: 10, skewX: -6 },
          { xPercent: -10, skewX: 4, duration: 1.0, ease: 'none' },
          0,
        )
        .fromTo(
          '.sp-line-3',
          { xPercent: -6, skewX: 4 },
          { xPercent: 12, skewX: -4, duration: 1.0, ease: 'none' },
          0,
        )
        .to('.sp-eye-bg', { rotation: 160, scale: 1.25, duration: 1.1, ease: 'none' }, 0)
        .to('.sp-scroll-cue', { autoAlpha: 0, y: 18, duration: 0.25 }, 0.2)
        .to(
          section,
          { backgroundColor: '#DFE8FF', duration: 0.45, ease: 'power1.inOut' },
          0.35,
        )
        .to(
          '.sp-line-1',
          { xPercent: -75, autoAlpha: 0, duration: 0.5, ease: 'power2.in' },
          0.75,
        )
        .to(
          '.sp-line-2',
          { xPercent: 75, autoAlpha: 0, duration: 0.5, ease: 'power2.in' },
          0.78,
        )
        .to(
          '.sp-line-3',
          { xPercent: -75, autoAlpha: 0, duration: 0.5, ease: 'power2.in' },
          0.81,
        )
        .to('.sp-act1-meta', { autoAlpha: 0, y: -24, duration: 0.35 }, 0.72)
        .to(
          section,
          { backgroundColor: '#0D0F16', color: '#FFFFFF', duration: 0.45, ease: 'power2.inOut' },
          0.92,
        )
        .to(
          '.sp-rail-label',
          { color: '#DFE8FF', duration: 0.4, ease: 'power2.inOut' },
          0.92,
        )
        .to(
          '.sp-rail-track',
          { backgroundColor: 'rgba(255,255,255,0.2)', duration: 0.4, ease: 'power2.inOut' },
          0.92,
        )
        .to('.sp-act2-layer', { autoAlpha: 1, duration: 0.01 }, 0.95)
        .to(
          '.sp-quiet-card',
          { scale: 1, autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          1.0,
        )
        .to(
          '.sp-noise-1',
          { xPercent: 8, yPercent: 18, rotation: -11, scale: 1, duration: 0.55, ease: 'power3.out' },
          1.02,
        )
        .to(
          '.sp-noise-2',
          { xPercent: -10, yPercent: 20, rotation: 10, scale: 1, duration: 0.55, ease: 'power3.out' },
          1.06,
        )
        .to(
          '.sp-noise-3',
          { xPercent: 12, yPercent: -16, rotation: 9, scale: 1, duration: 0.55, ease: 'power3.out' },
          1.1,
        )
        .to(
          '.sp-noise-4',
          { xPercent: -12, yPercent: -18, rotation: -10, scale: 1, duration: 0.55, ease: 'power3.out' },
          1.14,
        )
        .to('.sp-noise-1', { xPercent: -160, yPercent: -150, rotation: -45, scale: 1.2, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 1.85)
        .to('.sp-noise-2', { xPercent: 165, yPercent: -140, rotation: 48, scale: 1.2, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 1.88)
        .to('.sp-noise-3', { xPercent: -165, yPercent: 145, rotation: 40, scale: 1.2, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 1.91)
        .to('.sp-noise-4', { xPercent: 160, yPercent: 145, rotation: -42, scale: 1.2, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, 1.94)
        .to('.sp-quiet-card', { scale: 1.04, y: 0, duration: 0.28, ease: 'power2.out' }, 2.15)
        .to('.sp-quiet-card', { scale: 0.85, y: -36, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 2.46)
        .to('.sp-act2-layer', { autoAlpha: 0, duration: 0.01 }, 2.8)
        .to('.sp-act3-layer', { autoAlpha: 1, duration: 0.01 }, 2.56)
        .to(
          '.sp-act3-text',
          { y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.08, ease: 'power3.out' },
          2.6,
        )
        .to(
          '.sp-exactly',
          { scale: 1, autoAlpha: 1, rotation: -2, duration: 0.48, ease: 'expo.out' },
          2.82,
        )
        .to(
          '.sp-saaz-pop',
          { yPercent: 0, autoAlpha: 1, rotation: 0, duration: 0.58, ease: 'back.out(1.4)' },
          2.88,
        )
        .to({}, { duration: 0.4 });
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative h-[100svh] min-h-[600px] max-h-[1080px] w-full overflow-hidden bg-paper text-ink border-t border-line motion-reduce:h-auto motion-reduce:max-h-none motion-reduce:py-20"
    >
      <div
        aria-hidden="true"
        className="sp-eye-bg pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.07] motion-reduce:hidden"
      >
        <PixelEye size={340} tone="on-light" trackPointer={false} />
      </div>

      <div className="sp-act1-meta relative z-20 flex items-center justify-between px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 motion-reduce:px-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt">
          <span className="h-1.5 w-1.5 bg-cobalt" aria-hidden="true" />
          01 · The scroll-past
        </span>
        <span className="sp-scroll-cue hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-graphite motion-reduce:hidden">
          Scroll to play
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center gap-1 sm:gap-2 select-none pointer-events-none motion-reduce:static motion-reduce:my-10">
        <p className="sp-line-1 font-display text-[15vw] sm:text-[12vw] lg:text-[10.5vw] leading-[0.88] tracking-[-0.03em] text-ink whitespace-nowrap px-4 sm:px-8">
          Good products
        </p>
        <p className="sp-line-2 font-display italic text-[15vw] sm:text-[12vw] lg:text-[10.5vw] leading-[0.88] tracking-[-0.03em] text-cobalt text-right whitespace-nowrap px-4 sm:px-8">
          lose to louder
        </p>
        <p className="sp-line-3 font-display text-[15vw] sm:text-[12vw] lg:text-[10.5vw] leading-[0.88] tracking-[-0.03em] text-ink whitespace-nowrap px-4 sm:px-8">
          ones every day.
        </p>
      </div>

      <div className="sp-act2-layer absolute inset-0 z-20 flex items-center justify-center px-5 pointer-events-none motion-reduce:hidden">
        <div className="sp-quiet-card relative z-10 w-full max-w-[400px] rounded-[2rem] border-2 border-cobalt bg-paper p-7 sm:p-9 text-center text-ink shadow-[0_32px_90px_rgba(42,95,216,0.45)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cobalt">
            Quietly sitting underneath
          </p>
          <h3 className="mt-3 font-display text-4xl sm:text-5xl leading-[0.95] text-ink">
            Your <span className="italic text-cobalt">product.</span>
          </h3>
          <p className="mt-3 text-sm text-graphite leading-[1.5]">
            Built with care. Buried under louder ads shouting the same thing.
          </p>
        </div>

        {NOISE_POSTERS.map((ad, index) => (
          <div
            key={ad.id}
            aria-hidden="true"
            className={`sp-noise-${index + 1} absolute z-20 rounded-2xl border-2 p-4 sm:p-5 shadow-2xl ${ad.className}`}
          >
            <span
              className={`inline-block rounded-sm px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] ${ad.accent}`}
            >
              {ad.badge}
            </span>
            <p className="mt-2.5 text-xl sm:text-2xl font-extrabold leading-tight tracking-tight blur-[0.8px]">
              {ad.headline}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-white/70 blur-[0.6px]">
              {ad.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="sp-act3-layer absolute inset-0 z-30 flex items-center justify-center px-5 sm:px-8 lg:px-10 motion-reduce:static motion-reduce:bg-ink motion-reduce:text-paper motion-reduce:py-16">
        <div className="mx-auto w-full max-w-[1200px] grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-paper">
            <p className="sp-act3-text text-xs font-bold uppercase tracking-[0.16em] text-sky">
              03 · The point
            </p>
            <h2 className="sp-act3-text font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-paper">
              You just scrolled past an ad. What was it{' '}
              <span className="italic text-sky">for?</span>
            </h2>
            <p className="sp-exactly inline-block font-display italic text-7xl sm:text-8xl lg:text-[7.5rem] leading-[0.9] text-cobalt origin-left will-change-transform">
              Exactly.
            </p>
            <p className="sp-act3-text text-base sm:text-lg text-paper/80 max-w-lg leading-[1.55]">
              It was probably a good product too. We look properly before anything is
              made, so being good is enough to get noticed.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end">
            <div className="sp-saaz-pop flex flex-col items-center will-change-transform">
              <div className="stepped-pill mb-3 bg-paper px-4 py-2 text-xs sm:text-sm font-bold text-ink shadow-xl">
                &ldquo;Nice ad. Which brand was it for?&rdquo;
              </div>
              <div className="w-[180px] sm:w-[220px] lg:w-[240px]">
                <SaazSprite
                  kind="pose"
                  name="arms-crossed"
                  variant="outlined"
                  alt="saaz unimpressed with forgettable ads"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-40 px-5 sm:px-8 lg:px-10 pb-5 sm:pb-6 pointer-events-none motion-reduce:hidden">
        <div className="mx-auto max-w-[1360px] space-y-2">
          <div className="sp-rail-label flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-cobalt">
            <span>01 Noise</span>
            <span>02 Scroll</span>
            <span>03 Exactly</span>
          </div>
          <div className="sp-rail-track h-[3px] w-full overflow-hidden rounded-full bg-cobalt/20">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-cobalt"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
