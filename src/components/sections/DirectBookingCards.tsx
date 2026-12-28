'use client';

import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { trackCheckup } from '@/lib/analytics';
import { buildEmailUrl, buildWhatsAppUrl } from '@/lib/utils';

export function DirectBookingCards() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCheckup('whatsapp', 'checkup-page')}
        className="group flex items-start justify-between gap-4 bg-brand-blue text-offwhite p-6 transition-colors hover:bg-brand-blue-hover"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-offwhite/85">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Fastest way · WhatsApp
          </div>
          <p className="text-xl font-bold tracking-[-0.02em]">
            {SITE_CONFIG.contact.whatsappDisplay}
          </p>
          <p className="text-sm text-offwhite/90">
            Opens a chat with the check-up message already typed.
          </p>
        </div>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>

      <a
        href={SITE_CONFIG.contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCheckup('instagram', 'checkup-page')}
        className="group flex items-start justify-between gap-4 bg-cap-navy text-offwhite border border-cap-grey/20 p-6 transition-colors hover:border-offwhite/50"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Instagram DM
          </div>
          <p className="text-xl font-bold tracking-[-0.02em]">
            @{SITE_CONFIG.contact.instagramHandle}
          </p>
          <p className="text-sm text-cap-grey">
            Send us your page handle and say &ldquo;check-up&rdquo;.
          </p>
        </div>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-cap-grey transition-transform group-hover:text-offwhite group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>

      <a
        href={buildEmailUrl()}
        onClick={() => trackCheckup('email', 'checkup-page')}
        className="group flex items-start justify-between gap-4 bg-cap-navy text-offwhite border border-cap-grey/20 p-6 transition-colors hover:border-offwhite/50"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
          </div>
          <p className="text-xl font-bold tracking-[-0.02em]">
            {SITE_CONFIG.contact.email}
          </p>
          <p className="text-sm text-cap-grey">
            Prefer email? Send a link to your business or page.
          </p>
        </div>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-cap-grey transition-transform group-hover:text-offwhite group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
