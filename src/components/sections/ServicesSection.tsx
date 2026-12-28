'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CONFIRMED_SERVICES,
  SERVICES,
  SERVICES_HEADING,
  type ServiceItem,
} from '@/content/services';
import { SAAZ_LINES } from '@/content/saaz';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { cn } from '@/lib/utils';

export function ServicesSection() {
  const [showAllNine, setShowAllNine] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const visibleServices = showAllNine ? SERVICES : CONFIRMED_SERVICES;
  const activeExpression = activeService?.saazExpression ?? 'reading';
  const activeLine = activeService
    ? SAAZ_LINES.servicesById[activeService.id]
    : SAAZ_LINES.servicesDefault;

  return (
    <section id="services" className="bg-offwhite text-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Services"
            lead={SERVICES_HEADING.lead}
            accent={SERVICES_HEADING.accent}
            description={SERVICES_HEADING.body}
            theme="light"
          />

          <div
            className="inline-flex self-start bg-ink p-1 stepped-box-sm shrink-0"
            role="tablist"
            aria-label="Preview service count"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!showAllNine}
              onClick={() => setShowAllNine(false)}
              className={cn(
                'stepped-box-sm px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                !showAllNine
                  ? 'bg-offwhite text-ink'
                  : 'text-cap-grey hover:text-offwhite',
              )}
            >
              5 confirmed
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showAllNine}
              onClick={() => setShowAllNine(true)}
              className={cn(
                'stepped-box-sm px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                showAllNine
                  ? 'bg-offwhite text-ink'
                  : 'text-cap-grey hover:text-offwhite',
              )}
            >
              Preview all 9
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleServices.map((service, index) => {
              const isSelected = activeService?.id === service.id;
              const isSpannedFifth = !showAllNine && index === 4;

              return (
                <Link
                  key={service.id}
                  href={`/services#${service.anchor}`}
                  onMouseEnter={() => setActiveService(service)}
                  onFocus={() => setActiveService(service)}
                  className={cn(
                    'group flex flex-col justify-between gap-5 border p-6 transition-colors duration-150 bg-offwhite',
                    isSpannedFifth && 'sm:col-span-2',
                    isSelected
                      ? 'border-ink bg-ink text-offwhite'
                      : 'border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-offwhite',
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-xl font-bold tracking-[-0.02em] leading-tight">
                        {service.title}
                      </h3>
                      {service.status === 'to-confirm' ? (
                        <SteppedLabel tone="navy" className="shrink-0">
                          To confirm
                        </SteppedLabel>
                      ) : null}
                    </div>
                    <p
                      className={cn(
                        'text-sm sm:text-[15px] leading-[1.45] transition-colors',
                        isSelected
                          ? 'text-cap-grey'
                          : 'text-soft-ink group-hover:text-cap-grey',
                      )}
                    >
                      {service.summary}
                    </p>
                  </div>

                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 text-sm font-semibold transition-colors',
                      isSelected
                        ? 'text-offwhite'
                        : 'text-brand-blue group-hover:text-offwhite',
                    )}
                  >
                    See details
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-ink text-offwhite p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-cap-grey/15 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
                saaz&apos;s take
              </span>
              <span className="text-xs text-cap-grey">
                {activeService ? activeService.title : 'Pick one'}
              </span>
            </div>

            <div className="flex justify-center py-2">
              <div className="w-40 sm:w-44">
                <SaazSprite
                  kind="expression"
                  name={activeExpression}
                  variant="outlined"
                  className="w-full"
                />
              </div>
            </div>

            <p className="text-base sm:text-lg font-semibold leading-[1.35] text-offwhite">
              &ldquo;{activeLine}&rdquo;
            </p>

            <Link
              href={activeService ? `/services#${activeService.anchor}` : '/services'}
              className="stepped-box inline-flex w-full items-center justify-center gap-2 bg-brand-blue px-5 py-3 text-sm font-semibold text-offwhite hover:bg-brand-blue-hover transition-colors"
            >
              {activeService ? 'Open service details' : 'See all services'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
