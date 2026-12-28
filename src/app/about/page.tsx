import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';
import { PixelEye } from '@/components/ui/PixelEye';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export const metadata: Metadata = {
  title: 'About',
  description:
    'tobenoticed is a marketing agency in India run by Arjun. We look hard at a business before making anything.',
};

const SAAZ_MOODS = [
  { name: 'deadpan' as const, label: 'Deadpan', note: 'His default.' },
  { name: 'side-eye' as const, label: 'Side-eye', note: 'Spots a bad ad.' },
  { name: 'reading' as const, label: 'Reading', note: 'Checks the numbers.' },
  { name: 'approves' as const, label: 'Approves', note: 'Actually good work.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-offwhite py-16 sm:py-24 border-b border-cap-grey/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <SteppedLabel tone="blue">About</SteppedLabel>
            <h1 className="headline-tight text-[2.5rem] sm:text-6xl text-offwhite">
              For everyone who needs to be{' '}
              <span className="font-italic-accent font-normal">noticed.</span>
            </h1>
            <p className="text-base sm:text-lg text-cap-grey leading-[1.5] max-w-xl">
              {SITE_CONFIG.name} is a marketing agency in {SITE_CONFIG.country}, run by{' '}
              {SITE_CONFIG.founder}. We work with any business that has a good product
              too few people see — growing brands, established family businesses, online
              sellers, and creators.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-center justify-center bg-brand-blue p-10 sm:p-14 gap-5">
            <PixelEye size={72} tone="on-blue" />
            <p className="text-sm sm:text-base font-medium text-offwhite text-left lg:text-center max-w-xs leading-[1.45]">
              The eye in our logo: we look hard at a business before we speak or make
              anything.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-offwhite text-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="headline-tight text-3xl sm:text-4xl text-ink">
              You talk directly to{' '}
              <span className="font-italic-accent font-normal">
                {SITE_CONFIG.founder}.
              </span>
            </h2>
            <p className="text-base text-soft-ink leading-[1.55]">
              There is no account manager passing notes along. When you book a free
              20-minute check-up, you speak straight to the person who runs the agency.
            </p>
            <p className="text-base text-soft-ink leading-[1.55]">
              We start by finding what is stopping people from buying from you and fix
              that first. Updates stay plain: what worked, what did not, and what we do
              next.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-ink/15 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-blue">
                Starting out
              </p>
              <p className="text-sm text-ink leading-[1.45]">
                Nobody knows you yet. We help with the look, the page, and the first
                customers.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-blue">
                Already selling
              </p>
              <p className="text-sm text-ink leading-[1.45]">
                People like what you do, but too few find you. We find out why and fix
                it.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-blue">
                Ready to grow
              </p>
              <p className="text-sm text-ink leading-[1.45]">
                It works and you want more of it. We add posts, videos, and automatic
                replies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-offwhite py-16 sm:py-24 border-t border-cap-grey/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-4">
            <SteppedLabel tone="navy">Meet the mascot</SteppedLabel>
            <h2 className="headline-tight text-3xl sm:text-5xl text-offwhite">
              Meet <span className="font-italic-accent font-normal">saaz.</span>
            </h2>
            <p className="text-base sm:text-lg text-cap-grey leading-[1.5]">
              He says little, sees everything, and gets noticed anyway. saaz is 22,
              observant, quick-witted, and nonchalant. He roasts the ad, never the
              business behind it.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SAAZ_MOODS.map((mood) => (
              <div
                key={mood.name}
                className="bg-cap-navy border border-cap-grey/15 p-5 space-y-3 text-center"
              >
                <div className="w-24 sm:w-28 mx-auto">
                  <SaazSprite
                    kind="expression"
                    name={mood.name}
                    variant="outlined"
                    className="w-full"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-offwhite">{mood.label}</p>
                  <p className="text-xs text-cap-grey">{mood.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <SteppedButton href="/free-check-up" size="lg">
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
          </div>
        </div>
      </section>
    </>
  );
}
