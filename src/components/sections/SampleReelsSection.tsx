import { SAMPLE_REELS } from '@/content/saaz';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SaazReelCard } from '@/components/saaz/SaazReelCard';

export function SampleReelsSection() {
  return (
    <section
      id="sample-work"
      className="relative bg-ink-soft text-offwhite py-20 sm:py-28 lg:py-32 border-t border-offwhite/10 overflow-hidden"
    >
      <div className="bg-pixel-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Sample work"
            lead="Two short reels for"
            accent="tone."
            description="Both shops below are fictional examples. Videos only load when you tap play."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-6 max-w-4xl">
          {SAMPLE_REELS.map((reel, index) => (
            <SaazReelCard
              key={reel.id}
              reel={reel}
              expression={index === 0 ? 'approves' : 'side-eye'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
