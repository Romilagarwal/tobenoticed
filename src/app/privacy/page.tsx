import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';
import { SteppedLabel } from '@/components/ui/SteppedLabel';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE_CONFIG.name} handles basic contact details submitted through this website.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-offwhite text-ink py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4">
          <SteppedLabel tone="ink">Draft · To review before launch</SteppedLabel>
          <h1 className="headline-tight text-4xl sm:text-5xl text-ink">
            Privacy policy
          </h1>
          <p className="text-sm text-soft-ink">
            Last updated: December 2026
          </p>
        </div>

        <div className="space-y-6 text-base text-soft-ink leading-[1.6]">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">What we collect</h2>
            <p>
              If you use the check-up form, we ask only for your name, your business
              name, and one way to reach you (phone or email). If you tap WhatsApp,
              Instagram, or email, those platforms handle your message directly.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">How we use it</h2>
            <p>
              We use those details solely to arrange and follow up on your free
              20-minute check-up. We do not sell your details to anyone.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Measurement</h2>
            <p>
              We count taps on our check-up buttons separately for WhatsApp, Instagram,
              email, and the form so we know which way people prefer to book.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Questions</h2>
            <p>
              Email {SITE_CONFIG.contact.email} to ask what we hold or to ask us to
              delete it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
