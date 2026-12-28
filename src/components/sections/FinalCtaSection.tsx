'use client';

import { motion } from 'framer-motion';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { SAAZ_LINES } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { buildEmailUrl, buildWhatsAppUrl } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';

export function FinalCtaSection() {
  return (
    <section
      id="check-up"
      className="relative bg-ink text-offwhite border-t border-offwhite/10 pt-20 pb-0 sm:pt-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-pixel-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(540px circle at 82% 72%, rgba(47, 107, 255, 0.22), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 pb-12 lg:pb-24 space-y-6"
        >
          <SteppedLabel tone="blue">Free 20-minute check-up</SteppedLabel>
          <h2 className="headline-tight text-[2.5rem] sm:text-5xl lg:text-6xl text-offwhite">
            Start with a{' '}
            <span className="font-italic-accent font-normal text-electric-cyan">
              free
            </span>{' '}
            check-up
          </h2>
          <p className="max-w-lg text-base sm:text-lg text-cap-grey leading-[1.45]">
            In 20 minutes, we show you what is missing online and one thing you can fix
            today. The fix is yours to keep, whether you hire us or not.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <SteppedButton
              href="/free-check-up"
              size="lg"
              className="w-full sm:w-auto shadow-[0_0_32px_rgba(47,107,255,0.45)]"
            >
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
            <SteppedButton
              href={buildWhatsAppUrl()}
              external
              variant="offwhite"
              size="lg"
              onClick={() => trackCheckup('whatsapp', 'home-final-cta')}
              className="w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </SteppedButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-cap-grey">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCheckup('instagram', 'home-final-cta')}
              className="inline-flex items-center gap-1.5 hover:text-offwhite underline underline-offset-4 transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              Instagram @{SITE_CONFIG.contact.instagramHandle}
            </a>
            <a
              href={buildEmailUrl()}
              onClick={() => trackCheckup('email', 'home-final-cta')}
              className="inline-flex items-center gap-1.5 hover:text-offwhite underline underline-offset-4 transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONFIG.contact.email}
            </a>
          </div>
          <p className="text-xs text-cap-grey/75">{SAAZ_LINES.bookingReady}</p>
        </motion.div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-56 sm:w-64 lg:w-72">
            <SaazSprite
              kind="pose"
              name="cap-tip"
              variant="outlined"
              alt="saaz tipping his cap"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
