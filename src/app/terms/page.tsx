import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';

export const metadata: Metadata = {
  title: 'Terms',
  description: `Simple draft terms for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-paper text-ink py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3">
          <span className="inline-block rounded-full bg-sky px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cobalt">
            Draft · Review before launch
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-ink">Terms</h1>
        </div>

        <div className="space-y-6 text-base text-graphite leading-[1.6]">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">The free 20-minute check-up</h2>
            <p>
              There is no obligation to hire {SITE_CONFIG.name}. Any suggestion shared
              during the call is yours to keep.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">Sample work</h2>
            <p>
              paanch minit is a fictional brand created to show our creative approach.
              Its prices and characters are made up, and the food photos were made with
              AI.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-ink">Brand assets</h2>
            <p>
              The {SITE_CONFIG.name} name, logo, pixel eye, and saaz character belong to{' '}
              {SITE_CONFIG.name}. Please do not reuse or alter them without permission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
