'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, MessageCircle } from 'lucide-react';
import {
  SELF_CHECK_ITEMS,
  SELF_CHECK_SIGNS,
  SITE_CONFIG,
} from '@/content/site';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { buildWhatsAppUrl, cn } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';

gsap.registerPlugin(ScrollTrigger);

const CONFETTI_COLORS = ['#2A5FD8', '#0D0F16', '#FFFFFF', '#DFE8FF', '#1D46B3'];

function launchPixelConfetti(host: HTMLDivElement) {
  const count = 28;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    const size = 6 + (i % 3) * 3;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length] ?? '#2A5FD8';
    piece.style.position = 'absolute';
    piece.style.left = '50%';
    piece.style.top = '45%';
    piece.style.width = `${size}px`;
    piece.style.height = `${size}px`;
    piece.style.backgroundColor = color;
    piece.style.pointerEvents = 'none';
    piece.style.zIndex = '40';
    piece.style.border = color === '#FFFFFF' ? '1px solid #2A5FD8' : 'none';
    host.appendChild(piece);

    const seed = ((i * 37) % 100) / 100;
    const angle = (Math.PI * 2 * i) / count + (seed - 0.5) * 0.25;
    const dist = 110 + ((i * 53) % 140);
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 55;

    gsap.to(piece, {
      x: tx,
      y: ty + 120,
      rotation: (seed - 0.5) * 420,
      opacity: 0,
      duration: 0.9 + ((i * 19) % 45) / 100,
      ease: 'power2.out',
      onComplete: () => {
        piece.remove();
      },
    });
  }
}

export function SelfCheckScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const saazBounceRef = useRef<HTMLDivElement>(null);
  const scorePopRef = useRef<HTMLDivElement>(null);
  const confettiHostRef = useRef<HTMLDivElement>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.check-head-in', {
        x: -60,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });

      gsap.from('.check-row-in', {
        x: -52,
        opacity: 0,
        duration: 0.58,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
      });

      gsap.fromTo(
        '.check-saaz-scrub',
        { y: 78, rotation: 8, scale: 0.92 },
        {
          y: -18,
          rotation: -2,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'bottom 25%',
            scrub: 0.8,
          },
        },
      );
    }, sectionRef);

    return () => mm.revert();
  }, []);

  const firePixelConfetti = () => {
    const host = confettiHostRef.current;
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    launchPixelConfetti(host);
  };

  const bounceSaaz = (celebrate: boolean) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (saazBounceRef.current) {
      gsap.fromTo(
        saazBounceRef.current,
        { scaleY: celebrate ? 1.12 : 1.06, scaleX: celebrate ? 0.9 : 0.95, y: celebrate ? -14 : -6 },
        {
          scaleY: 1,
          scaleX: 1,
          y: 0,
          duration: celebrate ? 0.72 : 0.52,
          ease: 'elastic.out(1, 0.35)',
        },
      );
    }
    if (scorePopRef.current) {
      gsap.fromTo(
        scorePopRef.current,
        { scale: 0.84, opacity: 0.5 },
        { scale: 1, opacity: 1, duration: 0.34, ease: 'back.out(2)' },
      );
    }
    if (celebrate) {
      firePixelConfetti();
    }
  };

  const score = checkedIds.length;
  const signText = SELF_CHECK_SIGNS[score] ?? '';
  const missingFixes = SELF_CHECK_ITEMS.filter(
    (item) => !checkedIds.includes(item.id),
  ).map((item) => item.fix);

  const shopLabel = business.trim()
    ? `${business.trim()}${city.trim() ? `, ${city.trim()}` : ''}`
    : '';

  const messageBody = [
    shopLabel ? `Audit this shop: ${shopLabel}.` : 'Audit this shop.',
    `Self-check score: ${score}/4.`,
    missingFixes.length > 0
      ? `Missing: ${missingFixes.join(' ')}`
      : 'All four basics checked.',
  ].join(' ');

  const whatsappUrl = buildWhatsAppUrl(messageBody);

  const toggle = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    const hitFour = checkedIds.length < 4 && next.length === 4;
    setCheckedIds(next);
    setSentNotice(false);
    bounceSaaz(hitFour);
  };

  return (
    <section
      ref={sectionRef}
      id="check"
      className="bg-ice text-ink py-20 sm:py-28 lg:py-32 border-y border-line overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="check-head-in space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              Check your business
            </p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[0.96] text-ink">
              Can they buy from you? <span className="italic text-cobalt">Be honest.</span>
            </h2>
            <p className="text-sm sm:text-base text-graphite max-w-lg">
              Tick what is true today. Starts at zero — your exact result shows up on
              saaz&apos;s sign.
            </p>
          </div>

          <div className="space-y-2.5">
            {SELF_CHECK_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  data-cursor="TICK"
                  aria-checked={checked}
                  onClick={() => toggle(item.id)}
                  className={cn(
                    'check-row-in w-full flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors cursor-pointer',
                    checked
                      ? 'bg-cobalt border-cobalt text-paper'
                      : 'bg-paper border-line text-ink hover:border-cobalt/50',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors',
                      checked
                        ? 'bg-paper border-paper text-cobalt'
                        : 'border-ink/25 bg-ice',
                    )}
                  >
                    {checked ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <input
              type="text"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="Business name (optional)"
              aria-label="Business name"
              className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-graphite/70 focus:border-cobalt"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City (optional)"
              aria-label="City"
              className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-graphite/70 focus:border-cobalt"
            />
          </div>

          <div className="space-y-2.5 pt-1">
            {whatsappUrl ? (
              <MagneticButton
                href={whatsappUrl}
                external
                size="lg"
                data-cursor="SEND"
                onClick={() => {
                  trackCheckup('whatsapp', 'self-check');
                  setSentNotice(true);
                  bounceSaaz(true);
                }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send my result on WhatsApp
              </MagneticButton>
            ) : (
              <div className="space-y-2">
                <MagneticButton
                  size="lg"
                  data-cursor="SEND"
                  onClick={() => {
                    trackCheckup('whatsapp', 'self-check-preview');
                    setSentNotice(true);
                    bounceSaaz(true);
                  }}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send my result on WhatsApp
                </MagneticButton>
                <p className="text-xs text-graphite">
                  Preview mode: add <code className="font-mono">NEXT_PUBLIC_WHATSAPP</code> in
                  Vercel to open WhatsApp directly.
                </p>
              </div>
            )}

            <p className="text-xs text-graphite">
              Free 20-minute check-up. The fix is yours to keep.
            </p>

            {sentNotice ? (
              <p className="text-sm font-bold text-cobalt pt-1">
                Noticed. {SITE_CONFIG.contact.whatsappConfigured ? 'WhatsApp opened with:' : 'Message ready:'}{' '}
                <span className="font-normal text-graphite">&ldquo;{messageBody}&rdquo;</span>
              </p>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="check-saaz-scrub relative will-change-transform">
            <div ref={confettiHostRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
            <div
              ref={saazBounceRef}
              className="relative w-[260px] sm:w-[300px] lg:w-[320px] select-none origin-bottom will-change-transform"
            >
              <SaazSprite
                kind="pose"
                name={sentNotice ? 'cap-tip' : 'holding-blank-sign'}
                variant="plain"
                alt="saaz holding your check-up score sign"
                className="w-full"
              />

              {!sentNotice ? (
                <div
                  ref={scorePopRef}
                  aria-live="polite"
                  className="pointer-events-none absolute flex flex-col items-center justify-center px-2 text-center"
                  style={{
                    left: '11%',
                    top: '38.5%',
                    width: '78%',
                    height: '16.5%',
                  }}
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt tabular-nums leading-none">
                    {score} / 4
                  </span>
                  <span className="font-display italic text-[17px] sm:text-[19px] leading-[1.08] text-ink mt-1">
                    {signText}
                  </span>
                </div>
              ) : (
                <div className="mt-3 text-center">
                  <span className="stepped-pill inline-block bg-cobalt px-4 py-1.5 text-sm font-bold text-paper">
                    Noticed.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
