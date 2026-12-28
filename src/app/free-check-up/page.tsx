import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { DirectBookingCards } from '@/components/sections/DirectBookingCards';
import { CheckupForm } from '@/components/sections/CheckupForm';

export const metadata: Metadata = {
  title: 'Free 20-minute check-up',
  description:
    'Book a free 20-minute check-up on WhatsApp, Instagram, email, or the short form. We show you what is missing online and one fix to keep.',
};

export default function FreeCheckUpPage() {
  return (
    <section className="bg-ink text-offwhite py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <SteppedLabel tone="blue">Free 20-minute check-up · Contact</SteppedLabel>
            <h1 className="headline-tight text-[2.5rem] sm:text-6xl text-offwhite">
              Start with a <span className="font-italic-accent font-normal">free</span>{' '}
              <span className="whitespace-nowrap">check-up.</span>
            </h1>
            <p className="max-w-xl text-base sm:text-lg text-cap-grey leading-[1.45]">
              In 20 minutes, we show you what is missing online and one thing you can
              fix today. The fix is yours to keep, whether you hire us or not.
            </p>
            {SITE_CONFIG.isPlaceholderContact ? (
              <p className="text-xs text-warm-tan">
                Prototype note: phone number, Instagram handle, and email below are
                temporary placeholders until Arjun confirms the final ones.
              </p>
            ) : null}
          </div>

          <div className="lg:col-span-4 hidden lg:flex justify-end">
            <div className="w-40">
              <SaazSprite
                kind="expression"
                name="approves"
                variant="outlined"
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
              Pick the easiest way to reach us
            </h2>
            <DirectBookingCards />
          </div>

          <div className="lg:col-span-6">
            <CheckupForm />
          </div>
        </div>
      </div>
    </section>
  );
}
