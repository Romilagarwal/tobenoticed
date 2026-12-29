'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus } from 'lucide-react';
import {
  AUDIT_AREAS,
  CALL_TIMELINE,
  PILLARS,
  PRIORITY_ORDER,
} from '@/content/site';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { DraggableSticker } from '@/components/fx/DraggableSticker';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

export function OfferAndAuditScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const saazRef = useRef<HTMLDivElement>(null);
  const [openPillar, setOpenPillar] = useState<string>('story');
  const [fileTab, setFileTab] = useState<'audit' | 'call'>('audit');
  const [activeAreaId, setActiveAreaId] = useState<string>('buying');

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.offer-watermark',
        { xPercent: -8 },
        {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );

      gsap.from('.offer-left-panel', {
        x: -72,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 76%' },
      });

      gsap.from('.pillar-row-in', {
        x: -54,
        opacity: 0,
        duration: 0.62,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
      });

      gsap.fromTo(
        '.offer-file-tilt',
        {
          rotateX: 18,
          rotateY: -14,
          rotateZ: 3,
          y: 90,
          scale: 0.9,
          transformPerspective: 1100,
        },
        {
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          y: 0,
          scale: 1,
          transformPerspective: 1100,
          ease: 'none',
          scrollTrigger: {
            trigger: '.offer-file-wrap',
            start: 'top 92%',
            end: 'center 52%',
            scrub: 0.85,
          },
        },
      );

      const drifts = [
        { sel: '.offer-chip-1', y: -90, r: -14 },
        { sel: '.offer-chip-2', y: 78, r: 16 },
        { sel: '.offer-chip-3', y: -120, r: 12 },
        { sel: '.offer-chip-4', y: 92, r: -15 },
      ];
      for (const d of drifts) {
        gsap.fromTo(
          d.sel,
          { y: -d.y * 0.45, rotation: -d.r * 0.5 },
          {
            y: d.y,
            rotation: d.r,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        );
      }
    }, sectionRef);

    return () => mm.revert();
  }, []);

  const popSaaz = () => {
    const node = saazRef.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      node,
      { scale: 0.86, rotation: -6, y: 6 },
      { scale: 1, rotation: 0, y: 0, duration: 0.42, ease: 'elastic.out(1, 0.45)' },
    );
  };

  const activeArea =
    AUDIT_AREAS.find((item) => item.id === activeAreaId) ?? AUDIT_AREAS[0];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-paper text-ink py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-10 flex justify-center overflow-hidden"
      >
        <span className="offer-watermark font-display italic text-[17vw] leading-none text-cobalt/[0.045] whitespace-nowrap">
          look first
        </span>
      </div>

      <div className="offer-chip-1 hidden lg:block absolute top-20 right-[8%] z-30">
        <DraggableSticker baseRotate={7}>
          <span className="stepped-pill inline-block bg-ink px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper shadow-lg">
            Buying #1
          </span>
        </DraggableSticker>
      </div>

      <div className="offer-chip-2 hidden lg:block absolute top-[46%] left-[3%] z-30">
        <DraggableSticker baseRotate={-9}>
          <span className="inline-block rounded-full border border-cobalt/30 bg-sky px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt shadow-md">
            No fluff
          </span>
        </DraggableSticker>
      </div>

      <div className="offer-chip-3 hidden md:block absolute bottom-20 left-[12%] z-30">
        <DraggableSticker baseRotate={-6}>
          <span className="stepped-pill inline-block bg-cobalt px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper shadow-lg">
            15-min fix
          </span>
        </DraggableSticker>
      </div>

      <div className="offer-chip-4 hidden md:block absolute bottom-14 right-[5%] z-30">
        <DraggableSticker baseRotate={8}>
          <span className="inline-block rounded-full border border-line bg-paper px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-md">
            3 max
          </span>
        </DraggableSticker>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
        <div className="offer-left-panel lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              What we do
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.96] text-ink">
              We look before we <span className="italic text-cobalt">post.</span>
            </h2>
            <p className="text-base sm:text-lg text-graphite max-w-md leading-[1.5]">
              Three focused lanes. Nothing padded, nothing sold before we check what
              actually needs fixing.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {PILLARS.map((pillar) => {
              const isOpen = openPillar === pillar.id;
              return (
                <div key={pillar.id} className="pillar-row-in py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    data-cursor="OPEN"
                    onClick={() => setOpenPillar(isOpen ? '' : pillar.id)}
                    className="group w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-bold tabular-nums text-cobalt">
                        {pillar.index}
                      </span>
                      <div>
                        <span className="font-display text-3xl sm:text-4xl leading-none text-ink group-hover:text-cobalt transition-colors">
                          {pillar.title}
                        </span>
                        <span className="block text-sm text-graphite mt-1">
                          {pillar.punchline}
                        </span>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform duration-200',
                        isOpen && 'rotate-45 border-cobalt bg-cobalt text-paper',
                      )}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="accordion-body" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="pt-4 pl-8 sm:pl-9 space-y-2.5">
                        <p className="text-sm font-semibold text-ink">
                          {pillar.summary}
                        </p>
                        <ul className="space-y-1.5 text-sm text-graphite">
                          {pillar.items.map((line) => (
                            <li key={line} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="offer-file-wrap lg:col-span-6 relative">
          <div className="offer-file-tilt will-change-transform rounded-[2rem] bg-cobalt text-paper p-6 sm:p-8 lg:p-10 shadow-[0_32px_80px_rgba(42,95,216,0.34)] space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-paper/80">
                  Check-up file
                </p>
                <h3 className="font-display text-3xl sm:text-4xl leading-none text-paper">
                  Three problems. One <span className="italic">fix.</span>
                </h3>
              </div>

              <div ref={saazRef} className="w-14 sm:w-16 shrink-0 -mt-1">
                <SaazSprite
                  kind="expression"
                  name={fileTab === 'audit' ? 'reading' : 'talking'}
                  variant="outlined"
                  alt="saaz reviewing the check-up file"
                  className="w-full"
                />
              </div>
            </div>

            <div
              className="inline-flex rounded-full bg-ink/20 p-1"
              role="tablist"
              aria-label="Check-up file view"
            >
              <button
                type="button"
                role="tab"
                data-cursor="TAB"
                aria-selected={fileTab === 'audit'}
                onClick={() => {
                  setFileTab('audit');
                  popSaaz();
                }}
                className={cn(
                  'rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer',
                  fileTab === 'audit'
                    ? 'bg-paper text-cobalt'
                    : 'text-paper/85 hover:text-paper',
                )}
              >
                6-point audit
              </button>
              <button
                type="button"
                role="tab"
                data-cursor="TAB"
                aria-selected={fileTab === 'call'}
                onClick={() => {
                  setFileTab('call');
                  popSaaz();
                }}
                className={cn(
                  'rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer',
                  fileTab === 'call'
                    ? 'bg-paper text-cobalt'
                    : 'text-paper/85 hover:text-paper',
                )}
              >
                20-min call
              </button>
            </div>

            {fileTab === 'audit' ? (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {AUDIT_AREAS.map((area) => {
                    const active = area.id === activeAreaId;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        data-cursor="CHECK"
                        onClick={() => {
                          setActiveAreaId(area.id);
                          popSaaz();
                        }}
                        className={cn(
                          'rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                          active
                            ? 'bg-ink text-paper'
                            : 'bg-paper/15 text-paper hover:bg-paper/25',
                        )}
                      >
                        {area.index} {area.title}
                      </button>
                    );
                  })}
                </div>

                {activeArea ? (
                  <div className="rounded-2xl bg-paper text-ink p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-lg text-ink">
                        {activeArea.index}. {activeArea.title}
                      </p>
                      <span className="rounded-full bg-sky px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-cobalt">
                        {activeArea.tag}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-graphite leading-[1.45]">
                      {activeArea.checks.map((q) => (
                        <li key={q} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                          />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="space-y-2 border-t border-paper/20 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-paper/85">
                    Priority order (pick only 3)
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold text-paper">
                    {PRIORITY_ORDER.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span>{item}</span>
                        {idx < PRIORITY_ORDER.length - 1 ? (
                          <span className="text-paper/60" aria-hidden="true">
                            →
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-paper/20 border-y border-paper/20">
                {CALL_TIMELINE.map((row) => (
                  <div
                    key={row.minutes}
                    className="py-3.5 flex items-baseline gap-5 text-sm sm:text-[15px]"
                  >
                    <span className="w-20 shrink-0 font-bold tabular-nums text-paper">
                      {row.minutes} min
                    </span>
                    <span className="text-paper/95 leading-snug">{row.step}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-paper/85 max-w-xs">
                Only what we saw ourselves. We never guess lost sales.
              </p>
              <Link
                href="/audit"
                data-cursor="OPEN"
                className="stepped-pill inline-flex items-center gap-2 bg-paper px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-cobalt hover:bg-sky transition-colors"
              >
                See full audit
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
