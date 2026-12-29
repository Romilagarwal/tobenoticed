'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const HERO_FRAMES = [
  { src: '/work/paanch-minit/01-cover.webp', label: 'paanch minit · Cover' },
  { src: '/work/paanch-minit/04-packets.webp', label: 'paanch minit · Packets' },
  { src: '/work/paanch-minit/07-website.webp', label: 'paanch minit · Website' },
] as const;

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-left-in', {
        x: -60,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        stagger: 0.09,
      });
      gsap.from('.hero-right-in', {
        x: 72,
        rotate: 4,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.08,
      });
      gsap.from('.hero-saaz-in', {
        x: -36,
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'back.out(1.4)',
        delay: 0.3,
      });
      gsap.from('.hero-sticker', {
        scale: 0.5,
        rotation: -14,
        opacity: 0,
        duration: 0.65,
        ease: 'back.out(1.8)',
        stagger: 0.1,
        delay: 0.42,
      });
      gsap.to('.hero-right-in', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentFrame = HERO_FRAMES[frameIdx] ?? HERO_FRAMES[0];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-paper text-ink overflow-x-clip pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6 space-y-6 lg:pr-6">
            <div className="hero-left-in inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-cobalt">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              Look first. Make second.
            </div>

            <h1 className="hero-left-in font-display text-[3.35rem] sm:text-7xl lg:text-[5.5rem] leading-[0.94] tracking-[-0.02em] text-ink">
              You make the product. We get it{' '}
              <span className="italic text-cobalt">noticed.</span>
            </h1>

            <p className="hero-left-in max-w-md text-base sm:text-lg text-graphite leading-[1.5]">
              {SITE_CONFIG.heroSubline}
            </p>

            <div className="hero-left-in flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton href="/#check" size="lg">
                Check my business
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <Link
                href="/work/paanch-minit"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-ink hover:text-cobalt transition-colors"
              >
                See sample work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <span
              aria-hidden="true"
              className="hero-sticker animate-v4-float hidden sm:inline-block absolute -top-4 left-4 lg:-left-2 z-20 rounded-full bg-ink px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-paper -rotate-6 shadow-md"
            >
              Audit first
            </span>
            <span
              aria-hidden="true"
              className="hero-sticker animate-v4-float hidden sm:inline-block absolute top-14 -right-2 lg:-right-5 z-20 stepped-pill bg-cobalt px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-paper rotate-6 shadow-md"
              style={{ animationDelay: '1.2s' }}
            >
              20 min · Free
            </span>

            <div className="hero-saaz-in hidden sm:block absolute -left-4 md:-left-6 lg:-left-10 bottom-6 z-20 w-[108px] md:w-[126px] pointer-events-none">
              <SaazSprite
                kind="pose"
                name="pointing-left"
                variant="plain"
                priority
                alt="saaz pointing toward the headline"
                className="w-full"
              />
            </div>

            <Link
              href="/work/paanch-minit"
              className="hero-right-in group relative block w-full max-w-[520px] rounded-[2rem] overflow-hidden bg-ink shadow-[0_24px_64px_rgba(13,15,22,0.16)] aspect-[4/5]"
              aria-label="Open paanch minit sample campaign"
            >
              <Image
                src={currentFrame.src}
                alt={currentFrame.label}
                width={1080}
                height={1351}
                priority
                unoptimized
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-paper/80">
                    Sample campaign
                  </p>
                  <p className="font-display italic text-2xl sm:text-3xl text-paper leading-tight">
                    paanch minit
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-paper px-3.5 py-2 text-xs font-bold text-ink group-hover:bg-cobalt group-hover:text-paper transition-colors">
                  Open
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <div className="absolute -bottom-6 right-6 z-20 flex items-center gap-1.5">
              {HERO_FRAMES.map((frame, idx) => (
                <button
                  key={frame.src}
                  type="button"
                  onClick={() => setFrameIdx(idx)}
                  aria-label={`Preview ${frame.label}`}
                  className={cn(
                    'h-2 rounded-full transition-all cursor-pointer',
                    idx === frameIdx
                      ? 'w-7 bg-cobalt'
                      : 'w-2 bg-ink/20 hover:bg-ink/45',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
