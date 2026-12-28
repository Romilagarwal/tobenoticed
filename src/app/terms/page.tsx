import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site';
import { SteppedLabel } from '@/components/ui/SteppedLabel';

export const metadata: Metadata = {
  title: 'Terms',
  description: `Simple terms for using the ${SITE_CONFIG.name} website and free check-up.`,
};

export default function TermsPage() {
  return (
    <section className="bg-offwhite text-ink py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4">
          <SteppedLabel tone="ink">Draft · To review before launch</SteppedLabel>
          <h1 className="headline-tight text-4xl sm:text-5xl text-ink">Terms</h1>
          <p className="text-sm text-soft-ink">Last updated: December 2026</p>
        </div>

        <div className="space-y-6 text-base text-soft-ink leading-[1.6]">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">The free check-up</h2>
            <p>
              The 20-minute check-up comes with no obligation to hire{' '}
              {SITE_CONFIG.name}. Any suggestion shared during the session is yours to
              keep and use.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Sample work</h2>
            <p>
              Examples labeled as sample work feature fictional shops created to show
              our style and tone. They are not real client case studies.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Brand assets</h2>
            <p>
              The {SITE_CONFIG.name} name, logo, eye mark, and saaz mascot belong to{' '}
              {SITE_CONFIG.name}. Please do not reuse or alter them without permission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
