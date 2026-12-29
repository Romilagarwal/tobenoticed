'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PAANCH_MINIT_SLIDES } from '@/content/site';
import { SaazSprite } from '@/components/saaz/SaazSprite';

gsap.registerPlugin(ScrollTrigger);

interface FilmSlide {
  id: string;
  src: string;
  width: number;
  height: number;
  eyebrow: string;
  title: string;
  body: string;
}

const FILM_SLIDES: FilmSlide[] = [
  {
    id: 'cover',
    src: '/work/paanch-minit/01-cover.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'Featured case · Sample',
    title: 'One late friend. One whole brand.',
    body: 'paanch minit is a chakna brand we made up — from packets to a WhatsApp late fee.',
  },
  ...PAANCH_MINIT_SLIDES,
];

export function SampleWorkScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const saazRunnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const skewCards = gsap.utils.toArray<HTMLElement>('.film-card', section);
      const quickSkews = skewCards.map((el) =>
        gsap.quickTo(el, 'rotateY', { duration: 0.35, ease: 'power3.out' }),
      );

      let resetTimer: number | null = null;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getDistance(), window.innerHeight * 1.4)}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const total = FILM_SLIDES.length;
            const idx = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));

            if (counterRef.current) {
              counterRef.current.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
            }
            if (saazRunnerRef.current) {
              saazRunnerRef.current.style.left = `calc(${(p * 100).toFixed(2)}% - 24px)`;
            }

            const vel = Math.max(-14, Math.min(14, self.getVelocity() / -240));
            for (const q of quickSkews) {
              q(vel);
            }

            if (resetTimer !== null) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              for (const q of quickSkews) {
                q(0);
              }
            }, 140);
          },
        },
      });

      gsap.fromTo(
        '.work-watermark',
        { xPercent: 10 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(getDistance(), window.innerHeight * 1.4)}`,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        },
      );

      return () => {
        if (resetTimer !== null) window.clearTimeout(resetTimer);
      };
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative h-[100svh] min-h-[600px] max-h-[1080px] w-full overflow-hidden bg-ink text-paper flex flex-col justify-between motion-reduce:h-auto motion-reduce:max-h-none motion-reduce:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden"
      >
        <span className="work-watermark font-display italic text-[22vw] leading-none text-paper/[0.045] whitespace-nowrap">
          paanch minit
        </span>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky">
            Sample work
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[0.95] text-paper">
            Made-up brands. <span className="italic text-cobalt">Real effort.</span>
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <p className="hidden md:block text-xs text-paper/70 max-w-[230px] leading-snug text-right">
            Sample campaign for a fictional snack brand. Food photos made with AI.
          </p>
          <span
            ref={counterRef}
            className="rounded-full border border-paper/20 bg-ink-soft px-3.5 py-1.5 text-xs font-bold tabular-nums tracking-[0.1em] text-paper motion-reduce:hidden"
          >
            01 / {String(FILM_SLIDES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="relative z-10 w-full overflow-hidden motion-reduce:overflow-x-auto py-4 sm:py-6"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={trackRef}
          className="flex items-stretch gap-5 sm:gap-7 px-5 sm:px-8 lg:px-12 w-max will-change-transform"
        >
          {FILM_SLIDES.map((slide, idx) => (
            <Link
              key={slide.id}
              href="/work/paanch-minit"
              data-cursor="OPEN"
              className="film-card group relative flex flex-col justify-between w-[80vw] sm:w-[360px] md:w-[400px] lg:w-[420px] shrink-0 overflow-hidden rounded-[1.75rem] border border-paper/15 bg-ink-soft will-change-transform"
            >
              <div className="relative h-[42svh] sm:h-[46svh] max-h-[420px] min-h-[240px] w-full overflow-hidden bg-[#141721]">
                <Image
                  src={slide.src}
                  alt={slide.title}
                  width={slide.width}
                  height={slide.height}
                  priority={idx === 0}
                  unoptimized
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-ink/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-sky tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {slide.eyebrow}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="font-display text-2xl sm:text-[1.7rem] leading-[1.02] text-paper group-hover:text-sky transition-colors">
                  {slide.title}
                </h3>
                <p className="text-xs sm:text-sm text-paper/75 leading-[1.45] line-clamp-2">
                  {slide.body}
                </p>
              </div>
            </Link>
          ))}

          <Link
            href="/work/paanch-minit"
            data-cursor="OPEN"
            className="film-card group flex flex-col justify-between w-[78vw] sm:w-[340px] md:w-[380px] shrink-0 rounded-[1.75rem] bg-cobalt p-7 sm:p-9 text-paper shadow-[0_24px_60px_rgba(42,95,216,0.4)] will-change-transform"
          >
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-ink/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-paper">
                Full case study
              </span>
              <h3 className="font-display text-4xl sm:text-5xl leading-[0.95] text-paper">
                See all 9 <span className="italic">slides.</span>
              </h3>
              <p className="text-sm text-paper/85 leading-[1.5]">
                Packets, lockscreen jokes, website, and the WhatsApp late fee — opened
                in full.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <span className="stepped-pill inline-flex items-center gap-2 bg-paper px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-cobalt group-hover:bg-sky transition-colors">
                Open case
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <ArrowRight
                className="h-6 w-6 text-paper/75 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </div>
          </Link>
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 pb-5 sm:pb-6 space-y-2">
        <div className="flex items-end justify-between gap-4">
          <p className="md:hidden text-[11px] text-paper/65">
            Sample brand · Food photos made with AI
          </p>
          <p className="hidden md:block text-[11px] font-bold uppercase tracking-[0.14em] text-paper/55">
            Keep scrolling to scrub the reel
          </p>
          <Link
            href="/work/paanch-minit"
            data-cursor="OPEN"
            className="text-[11px] font-bold uppercase tracking-[0.12em] text-sky hover:text-paper transition-colors"
          >
            Jump to full case →
          </Link>
        </div>

        <div className="relative pt-14 motion-reduce:hidden">
          <div
            ref={saazRunnerRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[3px] w-12 transition-none"
            style={{ left: 'calc(0% - 24px)' }}
          >
            <SaazSprite
              kind="expression"
              name="approves"
              variant="outlined"
              alt="saaz riding the progress bar"
              className="w-full"
            />
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-paper/15">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-cobalt"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
