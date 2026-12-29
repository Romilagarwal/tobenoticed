import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: `Simple draft privacy notice for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-paper text-ink py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3">
          <span className="inline-block rounded-full bg-sky px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cobalt">
            Draft · Review before launch
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-ink">Privacy</h1>
        </div>

        <div className="space-y-6 text-base text-graphite leading-[1.6]">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">No hidden tracking forms</h2>
            <p>
              This website does not store form submissions on a database. When you tap
              WhatsApp, Instagram, or email, your message goes directly through that
              service.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">Basic measurement</h2>
            <p>
              Button taps on check-up links may be counted by channel (WhatsApp,
              Instagram, email) once live analytics are connected.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">Questions</h2>
            <p>
              {SITE_CONFIG.contact.emailConfigured
                ? `Email ${SITE_CONFIG.contact.email} for any privacy question.`
                : 'A direct contact email will be listed here before public launch.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
