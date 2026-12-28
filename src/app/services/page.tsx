import type { Metadata } from 'next';
import {
  CONFIRMED_SERVICES,
  PENDING_SERVICES,
  SERVICES_HEADING,
} from '@/content/services';
import { SAAZ_LINES } from '@/content/saaz';
import { SITE_CONFIG } from '@/content/site';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Instagram posts and reels, websites, online shops, WhatsApp automation, and photo and video shoots — explained in plain words.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-offwhite py-16 sm:py-24 border-b border-cap-grey/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-5">
            <SteppedLabel tone="blue">Services</SteppedLabel>
            <h1 className="headline-tight text-[2.5rem] sm:text-6xl text-offwhite">
              {SERVICES_HEADING.lead}{' '}
              <span className="font-italic-accent font-normal">
                {SERVICES_HEADING.accent}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-cap-grey leading-[1.45] max-w-xl">
              {SERVICES_HEADING.body}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CONFIRMED_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.anchor}`}
                className="stepped-box-sm bg-cap-navy border border-cap-grey/20 px-3.5 py-2 text-xs sm:text-sm font-semibold text-offwhite hover:border-brand-blue transition-colors"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite text-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 divide-y divide-ink/15">
          {CONFIRMED_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.anchor}
              className="scroll-mt-24 py-12 sm:py-16 first:pt-0 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <SteppedLabel tone="blue">Included at launch</SteppedLabel>
                <h2 className="headline-tight text-3xl sm:text-4xl text-ink">
                  {service.title}
                </h2>
                <p className="text-base sm:text-lg text-soft-ink leading-[1.45] max-w-xl">
                  {service.summary}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink leading-[1.45]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-blue"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-ink text-offwhite p-6 sm:p-8 flex items-center gap-5">
                <div className="w-20 sm:w-24 shrink-0">
                  <SaazSprite
                    kind="expression"
                    name={service.saazExpression}
                    variant="outlined"
                    className="w-full"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cap-grey">
                    saaz
                  </p>
                  <p className="text-sm sm:text-base font-medium leading-[1.4]">
                    &ldquo;{SAAZ_LINES.servicesById[service.id]}&rdquo;
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-offwhite py-16 sm:py-24 border-t border-cap-grey/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="To confirm with Arjun"
            lead="Additional services ready to"
            accent="add."
            description="These four stay marked as to-confirm until Arjun gives the final go-ahead."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PENDING_SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.anchor}
                className="scroll-mt-24 bg-cap-navy border border-cap-grey/15 p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-offwhite">
                    {service.title}
                  </h3>
                  <SteppedLabel tone="ink" className="shrink-0">
                    To confirm
                  </SteppedLabel>
                </div>
                <p className="text-sm sm:text-[15px] text-cap-grey leading-[1.45]">
                  {service.summary}
                </p>
                <ul className="space-y-2 border-t border-cap-grey/15 pt-4">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-xs sm:text-sm text-cap-grey leading-[1.45]"
                    >
                      — {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <SteppedButton href="/free-check-up" size="lg">
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
            <p className="text-sm text-cap-grey">
              Not sure which ones you need? That is what the 20-minute check-up is for.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
