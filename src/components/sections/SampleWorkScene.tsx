'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SaazSprite } from '@/components/saaz/SaazSprite';

gsap.registerPlugin(ScrollTrigger);

export function SampleWorkScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.work-head-in', {
        x: -50,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.from('.work-shot-left', {
        x: -48,
        y: 36,
        rotate: -4,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work-card-wrap', start: 'top 78%' },
      });
      gsap.from('.work-shot-right', {
        x: 48,
        y: -28,
        rotate: 4,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        delay: 0.08,
        scrollTrigger: { trigger: '.work-card-wrap', start: 'top 78%' },
      });
      gsap.from('.work-peek-in', {
        y: 44,
        opacity: 0,
        duration: 0.65,
        ease: 'back.out(1.6)',
        delay: 0.18,
        scrollTrigger: { trigger: '.work-card-wrap', start: 'top 76%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-ink text-paper py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="work-head-in space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky">
              Sample work
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.96] text-paper">
              Made-up brands. <span className="italic text-cobalt">Real effort.</span>
            </h2>
          </div>
          <p className="work-head-in text-sm text-paper/75 max-w-xs leading-[1.5]">
            Sample campaign for a fictional snack brand. Food photos were made with AI.
          </p>
        </div>

        <div className="work-card-wrap relative pt-10">
          <div
            aria-hidden="true"
            className="work-peek-in hidden sm:block absolute left-10 -top-2 z-20 w-[86px] pointer-events-none"
          >
            <SaazSprite
              kind="pose"
              name="peeking"
              variant="outlined"
              alt="saaz peeking over the case study card"
              className="w-full"
            />
          </div>

          <Link
            ref={cardRef}
            href="/work/paanch-minit"
            onMouseMove={onMove}
            onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
            className="group relative block overflow-hidden rounded-[2rem] border border-paper/15 bg-ink-soft css-view-scale"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 space-y-6 order-2 lg:order-1">
                <span className="inline-block rounded-full bg-paper/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper/90">
                  Featured case · Sample
                </span>
                <div className="space-y-3">
                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.96] text-paper">
                    One late friend. One whole <span className="italic text-sky">brand.</span>
                  </h3>
                  <p className="text-sm sm:text-base text-paper/80 leading-[1.55]">
                    paanch minit is a chakna brand we made up, then took from a name
                    and packets to campaign pictures, a website, and a WhatsApp late
                    fee.
                  </p>
                </div>
                <span className="stepped-pill inline-flex items-center gap-2 bg-cobalt px-6 py-3 text-sm font-bold text-paper group-hover:bg-paper group-hover:text-cobalt transition-colors">
                  Open case study
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-3 p-4 sm:p-6 order-1 lg:order-2 bg-[#141721]">
                <div className="work-shot-left aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="/work/paanch-minit/01-cover.webp"
                    alt="paanch minit packets cover"
                    width={1080}
                    height={1351}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="work-shot-right aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="/work/paanch-minit/02-idea.webp"
                    alt="paanch minit empty bowl idea sequence"
                    width={1080}
                    height={1351}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="hidden lg:inline-flex pointer-events-none absolute top-0 left-0 z-30 items-center gap-1 rounded-full bg-cobalt px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-paper transition-opacity duration-150"
              style={{
                opacity: cursor.active ? 1 : 0,
                transform: `translate3d(${cursor.x - 52}px, ${cursor.y - 18}px, 0)`,
              }}
            >
              View case
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
