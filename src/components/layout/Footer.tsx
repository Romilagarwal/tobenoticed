'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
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
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.footer-fly-left', {
        x: -44,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: footerRef.current, start: 'top 84%', once: true },
      });
      gsap.from('.footer-fly-right', {
        x: 44,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: footerRef.current, start: 'top 84%', once: true },
      });
      gsap.from('.footer-saaz-rise', {
        y: 64,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.footer-stage', start: 'top 88%', once: true },
      });
      gsap.fromTo(
        '.footer-watermark',
        { xPercent: -7 },
        {
          xPercent: 7,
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

    return () => mm.revert();
  }, []);

  const isDay = ist?.isDay ?? true;

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip bg-cobalt text-paper pt-14 sm:pt-20 pb-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-16 sm:bottom-20 flex justify-center overflow-hidden"
      >
        <span className="footer-watermark font-display italic text-[22vw] leading-none text-paper/[0.06] whitespace-nowrap">
          tobenoticed
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-paper/20 pb-7">
          <nav
            aria-label="Footer navigation"
            className="footer-fly-left inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-full bg-paper px-4 py-2.5 text-ink w-fit"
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

          <div className="footer-fly-right flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-paper/95">
            {emailUrl ? (
              <a
                href={emailUrl}
                onClick={() => trackCheckup('email', 'footer')}
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-paper/80">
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
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-paper/80">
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
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                @{SITE_CONFIG.contact.instagram}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-paper/80">
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                [Instagram to be added]
              </span>
            )}
          </div>
        </div>

        <div className="footer-stage grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end pt-12 sm:pt-16">
          <div className="lg:col-span-7 space-y-6 pb-4 lg:pb-14">
            <div className="footer-fly-left inline-flex items-center gap-2 rounded-full bg-ink/20 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper tabular-nums">
              <span
                className="h-2 w-2 rounded-full bg-paper"
                aria-hidden="true"
              />
              {ist
                ? `${ist.time} IST · ${isDay ? 'Open until 20:00' : 'Opens at 10:00'}`
                : 'Open 10:00 – 20:00 IST'}
            </div>

            <h2 className="footer-fly-left font-display text-5xl sm:text-7xl lg:text-[6rem] leading-[0.91] tracking-[-0.02em] text-paper max-w-2xl">
              Your turn to be <span className="italic">noticed.</span>
            </h2>

            <p className="footer-fly-left text-base sm:text-lg text-paper/90 max-w-md leading-[1.5]">
              One free 20-minute look before anything is made. The fix is yours to keep.
            </p>

            <div className="footer-fly-left flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton href="/audit" tone="white" size="lg">
                Start the 20-min check-up
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-paper/35 px-5 py-3 text-sm font-semibold text-paper hover:bg-paper/10 transition-colors"
              >
                Say hi
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end pt-8 lg:pt-0">
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[72%] w-[230px] sm:w-[270px] lg:w-[290px] rounded-t-[999px] bg-ink/20 border-x border-t border-paper/15"
              />

              <div className="footer-saaz-rise relative z-10 flex flex-col items-center">
                <div className="stepped-pill mb-3 bg-paper px-3.5 py-1.5 text-xs font-bold text-ink shadow-lg whitespace-nowrap">
                  {isDay ? 'Ready when you are.' : 'Back at 10:00 IST.'}
                </div>

                {isDay ? (
                  <SaazSprite
                    kind="pose"
                    name="cap-tip"
                    variant="outlined"
                    alt="saaz tipping his cap goodbye"
                    className="w-[144px] sm:w-[164px] lg:w-[178px] h-auto block"
                  />
                ) : (
                  <SaazSprite
                    kind="pose"
                    name="hands-in-pockets"
                    variant="outlined"
                    alt="saaz standing off-hours with hands in pockets"
                    className="w-[126px] sm:w-[144px] lg:w-[156px] h-auto block"
                  />
                )}
              </div>
            </div>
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
