'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/content/site';
import { PixelEye } from '@/components/ui/PixelEye';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { buildEmailUrl, buildInstagramUrl, buildWhatsAppUrl } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';

gsap.registerPlugin(ScrollTrigger);

interface IstState {
  time: string;
  isDay: boolean;
}

function getIstState(): IstState {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
  const hourStr = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hour12: false,
  }).format(now);
  const hour = Number.parseInt(hourStr, 10);
  return {
    time,
    isDay: hour >= 10 && hour < 20,
  };
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [ist, setIst] = useState<IstState | null>(null);
  const whatsappUrl = buildWhatsAppUrl();
  const instagramUrl = buildInstagramUrl();
  const emailUrl = buildEmailUrl();

  useEffect(() => {
    const update = () => setIst(getIstState());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.footer-fly-left', {
        x: -44,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: footerRef.current, start: 'top 84%' },
      });
      gsap.from('.footer-fly-right', {
        x: 44,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: footerRef.current, start: 'top 84%' },
      });
      gsap.from('.footer-arch-up', {
        y: 48,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.2)',
        stagger: 0.06,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.footer-arch-row', start: 'top 96%', once: true },
      });
      gsap.fromTo(
        '.footer-watermark',
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const isDay = ist?.isDay ?? true;

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-cobalt text-paper pt-16 sm:pt-20 pb-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-14 sm:bottom-20 flex justify-center overflow-hidden"
      >
        <span className="footer-watermark font-display italic text-[21vw] leading-none text-paper/[0.08] whitespace-nowrap">
          tobenoticed
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-8">
            <nav
              aria-label="Footer navigation"
              className="footer-fly-left inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-full bg-paper px-4 py-2.5 text-ink"
            >
              <PixelEye size={20} tone="on-light" />
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-ink hover:text-cobalt transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <PixelEye size={20} tone="on-light" />
            </nav>

            <h2 className="footer-fly-left font-display text-5xl sm:text-7xl leading-[0.95] text-paper max-w-xl">
              Your turn to be <span className="italic">noticed.</span>
            </h2>
          </div>

          <div className="space-y-5 lg:text-right max-w-sm">
            <p className="footer-fly-right text-base sm:text-lg font-medium text-paper leading-[1.4]">
              {isDay ? "We're up. Say hi." : "We're off for now. Leave a message."}
            </p>

            <div className="footer-fly-right space-y-2.5 text-sm text-paper/95 lg:flex lg:flex-col lg:items-end">
              {emailUrl ? (
                <a
                  href={emailUrl}
                  onClick={() => trackCheckup('email', 'footer')}
                  className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.contact.email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  [email to be added]
                </span>
              )}

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCheckup('whatsapp', 'footer')}
                  className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  [WhatsApp to be added]
                </span>
              )}

              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCheckup('instagram', 'footer')}
                  className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  @{SITE_CONFIG.contact.instagram}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  [Instagram to be added]
                </span>
              )}

              <p className="text-xs text-paper/85 tabular-nums pt-1">
                {ist
                  ? `${ist.time} IST · ${isDay ? 'Open until 20:00' : 'Opens at 10:00'}`
                  : 'Open 10:00–20:00 IST'}
              </p>
            </div>

            <div className="footer-fly-right pt-2">
              <MagneticButton href="/audit" tone="white" size="md">
                Start the 20-min check-up
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="footer-arch-row mt-12 sm:mt-16 grid grid-cols-3 sm:grid-cols-5 items-end gap-3 sm:gap-5 max-w-4xl mx-auto">
          <div
            className="footer-arch-up h-24 sm:h-32 rounded-t-[2rem] bg-ink/16 flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.14em] text-paper/55"
            aria-hidden="true"
          >
            Story
          </div>
          <div
            className="footer-arch-up h-28 sm:h-36 rounded-t-[1.75rem] bg-ink/16 hidden sm:flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.14em] text-paper/55"
            aria-hidden="true"
          >
            Audit
          </div>
          <div className="footer-arch-up relative h-44 sm:h-52 rounded-t-[999px] bg-ink/25 flex items-end justify-center overflow-hidden px-3 pt-5 group">
            <div className="h-full flex items-end justify-center translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
              {isDay ? (
                <SaazSprite
                  kind="expression"
                  name="approves"
                  variant="outlined"
                  alt="saaz approving"
                  className="h-[136px] sm:h-[164px] w-auto object-contain"
                />
              ) : (
                <SaazSprite
                  kind="expression"
                  name="eyes-closed"
                  variant="outlined"
                  alt="saaz resting for the night"
                  className="h-[136px] sm:h-[164px] w-auto object-contain"
                />
              )}
            </div>
          </div>
          <div
            className="footer-arch-up h-28 sm:h-36 rounded-t-[1.75rem] bg-ink/16 hidden sm:flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.14em] text-paper/55"
            aria-hidden="true"
          >
            Work
          </div>
          <div
            className="footer-arch-up h-24 sm:h-32 rounded-t-[2rem] bg-ink/16 flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.14em] text-paper/55"
            aria-hidden="true"
          >
            Sell
          </div>
        </div>

        <div className="border-t border-paper/20 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-paper/90">
          <p>{SITE_CONFIG.tagline}</p>
          <p>
            © <span suppressHydrationWarning>2026</span> {SITE_CONFIG.name}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:underline underline-offset-4">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline underline-offset-4">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
