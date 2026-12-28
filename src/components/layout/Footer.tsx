'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LEGAL_LINKS, NAV_ITEMS, SITE_CONFIG } from '@/content/site';
import { trackCheckup } from '@/lib/analytics';
import { buildEmailUrl, buildWhatsAppUrl } from '@/lib/utils';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cap-grey/15 bg-ink text-offwhite">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-20 md:pb-20">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 space-y-5">
            <Link href="/" aria-label="tobenoticed home" className="inline-block">
              <Image
                src="/brand/logo-for-dark.svg"
                alt={SITE_CONFIG.name}
                width={200}
                height={74}
                unoptimized
                className="h-14 sm:h-16 w-auto"
              />
            </Link>
            <p className="max-w-md text-base text-cap-grey leading-[1.45]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-cap-grey/80">
              A marketing agency in {SITE_CONFIG.country}, run by {SITE_CONFIG.founder}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
              Pages
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-offwhite hover:text-cap-grey transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
              Book directly
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCheckup('whatsapp', 'footer')}
                  className="text-offwhite hover:text-cap-grey transition-colors"
                >
                  WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCheckup('instagram', 'footer')}
                  className="text-offwhite hover:text-cap-grey transition-colors"
                >
                  Instagram · @{SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={buildEmailUrl()}
                  onClick={() => trackCheckup('email', 'footer')}
                  className="text-offwhite hover:text-cap-grey transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cap-grey/15 pt-6 text-xs text-cap-grey sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{year}</span> {SITE_CONFIG.name}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-offwhite transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
