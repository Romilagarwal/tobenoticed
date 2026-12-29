'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { DraggableSticker } from '@/components/fx/DraggableSticker';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const HERO_FRAMES = [
  { src: '/work/paanch-minit/01-cover.webp', label: 'paanch minit · Cover' },
  { src: '/work/paanch-minit/04-packets.webp', label: 'paanch minit · Packets' },
  { src: '/work/paanch-minit/07-website.webp', label: 'paanch minit · Website' },
] as const;

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-left-in', {
        x: -70,
        opacity: 0,
        duration: 0.85,
        ease: 'power4.out',
        stagger: 0.09,
        delay: 0.2,
      });
      gsap.from('.hero-right-in', {
        x: 90,
        rotate: 6,
        scale: 0.9,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        delay: 0.22,
      });
      gsap.from('.hero-saaz-in', {
        x: -44,
        y: 60,
        rotate: -8,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.6)',
        delay: 0.42,
      });
      gsap.from('.hero-fly-chip', {
        scale: 0,
        rotation: -24,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(2)',
        stagger: 0.09,
        delay: 0.48,
      });

      gsap.to('.hero-scatter-1', {
        x: -90,
        y: -110,
        rotation: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
      gsap.to('.hero-scatter-2', {
        x: 110,
        y: -90,
        rotation: 26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
      gsap.to('.hero-scatter-3', {
        x: 80,
        y: 120,
        rotation: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
      gsap.to('.hero-saaz-scrub', {
        y: -120,
        x: -36,
        rotation: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
      gsap.to('.hero-card-parallax', {
        y: -60,
        rotation: -3,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
      gsap.to('.hero-headline-drift', {
        x: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const onTiltMove = (e: MouseEvent<HTMLDivElement>) => {
    const node = tiltRef.current;
    if (!node || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    node.style.transform = `perspective(1000px) rotateY(${(px * 10).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg)`;
  };

  const onTiltLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    }
  };

  const currentFrame = HERO_FRAMES[frameIdx] ?? HERO_FRAMES[0];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-paper text-ink overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 232, 255, 0.95) 0%, rgba(223, 232, 255, 0) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6 space-y-6 lg:pr-6">
            <div className="hero-left-in inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-cobalt">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              Look first. Make second.
            </div>

            <h1 className="hero-left-in font-display text-[3.35rem] sm:text-7xl lg:text-[5.8rem] leading-[0.92] tracking-[-0.025em] text-ink">
              <span className="hero-headline-drift block">
                You make the product. We get it{' '}
                <span className="italic text-cobalt">noticed.</span>
              </span>
            </h1>

            <p className="hero-left-in max-w-md text-base sm:text-lg text-graphite leading-[1.5]">
              {SITE_CONFIG.heroSubline}
            </p>

            <div className="hero-left-in flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton href="/#check" size="lg" data-cursor="CHECK">
                Check my business
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <Link
                href="/work/paanch-minit"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-ink hover:text-cobalt transition-colors"
              >
                See sample work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="hero-scatter-1 hidden sm:block absolute -top-6 left-2 lg:-left-6 z-30">
              <div className="hero-fly-chip">
                <DraggableSticker baseRotate={-9}>
                  <span className="inline-block rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-paper shadow-lg">
                    Audit first
                  </span>
                </DraggableSticker>
              </div>
            </div>

            <div className="hero-scatter-2 hidden sm:block absolute top-14 -right-2 lg:-right-6 z-30">
              <div className="hero-fly-chip">
                <DraggableSticker baseRotate={8}>
                  <span className="stepped-pill inline-block bg-cobalt px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-paper shadow-lg">
                    20 min · Free
                  </span>
                </DraggableSticker>
              </div>
            </div>

            <div className="hero-scatter-3 hidden sm:block absolute -bottom-5 right-14 z-30">
              <div className="hero-fly-chip">
                <DraggableSticker baseRotate={-5}>
                  <span className="inline-block rounded-full border border-cobalt/30 bg-sky px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-cobalt shadow-md">
                    Story · Creatives · Selling
                  </span>
                </DraggableSticker>
              </div>
            </div>

            <div className="hero-saaz-scrub hidden sm:block absolute -left-4 md:-left-6 lg:-left-12 bottom-8 z-30 w-[112px] md:w-[132px] pointer-events-none">
              <div className="hero-saaz-in">
                <SaazSprite
                  kind="pose"
                  name="pointing-left"
                  variant="plain"
                  priority
                  alt="saaz pointing toward the headline"
                  className="w-full"
                />
              </div>
            </div>

            <div
              onMouseMove={onTiltMove}
              onMouseLeave={onTiltLeave}
              className="hero-card-parallax relative w-full max-w-[500px]"
            >
              <div className="hero-right-in">
                <div
                  ref={tiltRef}
                  className="transition-transform duration-200 ease-out will-change-transform"
                >
                  <Link
                    href="/work/paanch-minit"
                    data-cursor="OPEN"
                    className="group relative block overflow-hidden rounded-[2rem] bg-ink shadow-[0_30px_70px_rgba(13,15,22,0.22)] aspect-[4/5]"
                    aria-label="Open paanch minit sample campaign"
                  >
                    <Image
                      src={currentFrame.src}
                      alt={currentFrame.label}
                      width={1080}
                      height={1351}
                      priority
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-4 z-20 flex items-center gap-1.5">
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
