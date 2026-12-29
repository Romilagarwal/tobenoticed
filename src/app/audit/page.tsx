import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import {
  AUDIT_AREAS,
  CALL_TIMELINE,
  PRIORITY_ORDER,
} from '@/content/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata: Metadata = {
  title: 'The 6-Point Audit',
  description:
    'How we inspect Buying, Website, Instagram, Google, WhatsApp follow-up, and similar businesses before making a single post.',
};

export default function AuditPage() {
  return (
    <>
      <section className="bg-paper text-ink py-16 sm:py-24 border-b border-line">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              Diagnostic first
            </p>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink">
              Six places we <span className="italic text-cobalt">look</span> before we
              make anything.
            </h1>
            <p className="text-base sm:text-lg text-graphite max-w-xl leading-[1.5]">
              Choose only three problems, strictly in order:{' '}
              <span className="font-semibold text-ink">
                {PRIORITY_ORDER.join(' → ')}
              </span>
              . Add one free fix you can do in 15 minutes and two things you already do
              well.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AUDIT_AREAS.map((area) => (
              <article
                key={area.id}
                className="rounded-[1.5rem] border border-line bg-ice p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tabular-nums text-cobalt">
                    {area.index}
                  </span>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-graphite border border-line">
                    {area.tag}
                  </span>
                </div>
                <h2 className="font-display text-3xl text-ink leading-none">
                  {area.title}
                </h2>
                <ul className="space-y-2 text-sm text-graphite leading-[1.45]">
                  {area.checks.map((check) => (
                    <li key={check} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cobalt text-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-paper/80">
              The 20-minute call
            </p>
            <h2 className="font-display text-4xl sm:text-6xl leading-[0.96] text-paper">
              No pitch deck. Just what we <span className="italic">saw.</span>
            </h2>
            <p className="text-sm sm:text-base text-paper/85">
              We only mention what we saw ourselves, and we never guess lost sales.
            </p>
          </div>

          <div className="divide-y divide-paper/20 border-y border-paper/20">
            {CALL_TIMELINE.map((row) => (
              <div
                key={row.minutes}
                className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10"
              >
                <span className="w-28 shrink-0 font-bold text-lg tabular-nums text-paper">
                  {row.minutes} min
                </span>
                <span className="text-base sm:text-xl text-paper/95">{row.step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice text-ink py-16 sm:py-24 border-t border-line">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
            Ready when you are
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[0.96] text-ink">
            Send your shop name and say{' '}
            <span className="italic text-cobalt">&ldquo;audit this shop.&rdquo;</span>
          </h2>
          <p className="text-base text-graphite max-w-md mx-auto">
            We look properly before replying. The 20-minute call and one 15-minute fix
            are free to keep.
          </p>
          <div className="pt-2">
            <MagneticButton href="/contact" size="lg">
              Request a free check-up
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
