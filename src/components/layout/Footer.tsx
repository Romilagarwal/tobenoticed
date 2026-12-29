'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/content/site';
import { PixelEye } from '@/components/ui/PixelEye';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { buildEmailUrl, buildInstagramUrl, buildWhatsAppUrl } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';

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

  const isDay = ist?.isDay ?? true;

  return (
    <footer className="relative overflow-hidden bg-cobalt text-paper pt-16 sm:pt-20 pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-12 sm:bottom-16 flex justify-center overflow-hidden"
      >
        <span className="font-display italic text-[20vw] leading-none text-paper/[0.08] whitespace-nowrap">
          tobenoticed
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-8">
            <nav
              aria-label="Footer navigation"
              className="inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-full bg-paper px-4 py-2.5 text-ink"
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

            <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] text-paper max-w-xl">
              Your turn to be <span className="italic">noticed.</span>
            </h2>
          </div>

          <div className="space-y-5 lg:text-right max-w-sm">
            <p className="text-base sm:text-lg font-medium text-paper leading-[1.4]">
              {isDay
                ? "We're up. Say hi."
                : "We're off for now. Leave a message."}
            </p>

            <div className="space-y-2 text-sm text-paper/95 lg:flex lg:flex-col lg:items-end">
              {emailUrl ? (
                <a
                  href={emailUrl}
                  onClick={() => trackCheckup('email', 'footer')}
                  className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {SITE_CONFIG.contact.email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <Mail className="h-4 w-4" aria-hidden="true" />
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
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-paper/85">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  [WhatsApp to be added]
                </span>
              )}

              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCheckup('instagram', 'footer')}
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  @{SITE_CONFIG.contact.instagram}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-paper/85">[Instagram to be added]</span>
              )}

              <p className="text-xs text-paper/85 tabular-nums pt-1">
                {ist ? `IST ${ist.time} · ${SITE_CONFIG.contact.hoursLabel}` : SITE_CONFIG.contact.hoursLabel}
              </p>
            </div>

            <div className="pt-2">
              <MagneticButton href="/audit" tone="white" size="md">
                Start the 20-min check-up
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-3 sm:grid-cols-5 items-end gap-3 sm:gap-5 max-w-4xl mx-auto">
          <div className="h-24 sm:h-32 rounded-t-[2rem] bg-ink/18" aria-hidden="true" />
          <div className="h-20 sm:h-28 rounded-t-[1.5rem] bg-ink/18 hidden sm:block" aria-hidden="true" />
          <div className="relative h-32 sm:h-44 rounded-t-[999px] bg-ink/25 flex items-end justify-center overflow-hidden group">
            <div className="w-[82px] sm:w-[112px] translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
              {isDay ? (
                <SaazSprite
                  kind="pose"
                  name="cap-tip"
                  variant="outlined"
                  alt="saaz tipping his cap"
                  className="w-full"
                />
              ) : (
                <SaazSprite
                  kind="expression"
                  name="eyes-closed"
                  variant="outlined"
                  alt="saaz resting for the night"
                  className="w-full"
                />
              )}
            </div>
          </div>
          <div className="h-20 sm:h-28 rounded-t-[1.5rem] bg-ink/18 hidden sm:block" aria-hidden="true" />
          <div className="h-24 sm:h-32 rounded-t-[2rem] bg-ink/18" aria-hidden="true" />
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
