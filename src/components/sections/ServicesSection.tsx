'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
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
import { SpotlightCard } from '@/components/fx/SpotlightCard';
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
    <section
      id="services"
      className="relative bg-ink text-offwhite py-20 sm:py-28 lg:py-32 border-b border-offwhite/10 overflow-x-clip"
    >
      <div className="bg-pixel-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Services"
            lead={SERVICES_HEADING.lead}
            accent={SERVICES_HEADING.accent}
            description={SERVICES_HEADING.body}
          />

          <div
            className="glass-panel inline-flex self-start p-1 stepped-box-sm shrink-0"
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
                  ? 'bg-brand-blue text-offwhite'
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
                  ? 'bg-brand-blue text-offwhite'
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
                <SpotlightCard
                  key={service.id}
                  className={cn(
                    isSpannedFifth && 'sm:col-span-2',
                    isSelected && 'border-electric-cyan/70',
                  )}
                >
                  <Link
                    href={`/services#${service.anchor}`}
                    onMouseEnter={() => setActiveService(service)}
                    onFocus={() => setActiveService(service)}
                    className="group flex h-full flex-col justify-between gap-5 p-6"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-electric-cyan tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {service.status === 'to-confirm' ? (
                          <SteppedLabel tone="ink" className="shrink-0">
                            To confirm
                          </SteppedLabel>
                        ) : null}
                      </div>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-offwhite leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-[1.45] text-cap-grey">
                        {service.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-cyan group-hover:text-offwhite transition-colors">
                      See details
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </SpotlightCard>
              );
            })}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 glass-panel p-6 sm:p-7 space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full blur-3xl"
              style={{ background: 'rgba(47, 107, 255, 0.28)' }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-offwhite/12 pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey">
                saaz&apos;s take
              </span>
              <span className="text-xs text-electric-cyan font-semibold truncate">
                {activeService ? activeService.title : 'Hover a card'}
              </span>
            </div>

            <div className="relative z-10 flex justify-center py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExpression}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="w-40 sm:w-44"
                >
                  <SaazSprite
                    kind="expression"
                    name={activeExpression}
                    variant="outlined"
                    className="w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="relative z-10 text-base sm:text-lg font-semibold leading-[1.35] text-offwhite min-h-[3.2rem]">
              &ldquo;{activeLine}&rdquo;
            </p>

            <Link
              href={activeService ? `/services#${activeService.anchor}` : '/services'}
              className="relative z-10 stepped-box inline-flex w-full items-center justify-center gap-2 bg-brand-blue px-5 py-3 text-sm font-semibold text-offwhite hover:bg-brand-blue-hover transition-colors shadow-[0_0_24px_rgba(47,107,255,0.35)]"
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
