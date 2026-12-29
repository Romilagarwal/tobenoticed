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

export function SelfCheckScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.check-head-in', {
        x: -50,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.from('.check-row-in', {
        x: -44,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
      });
      gsap.from('.check-saaz-in', {
        x: 68,
        y: 36,
        rotate: 4,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 74%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setSentNotice(false);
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
                onClick={() => {
                  trackCheckup('whatsapp', 'self-check');
                  setSentNotice(true);
                }}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send my result on WhatsApp
              </MagneticButton>
            ) : (
              <div className="space-y-2">
                <MagneticButton
                  size="lg"
                  onClick={() => {
                    trackCheckup('whatsapp', 'self-check-preview');
                    setSentNotice(true);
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
          <div className="check-saaz-in relative w-[260px] sm:w-[300px] lg:w-[320px] select-none">
            <SaazSprite
              kind="pose"
              name={sentNotice ? 'cap-tip' : 'holding-blank-sign'}
              variant="plain"
              alt="saaz holding your check-up score sign"
              className="w-full"
            />

            {!sentNotice ? (
              <div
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
    </section>
  );
}
