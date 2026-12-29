import { MagneticButton } from '@/components/ui/MagneticButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export default function NotFound() {
  return (
    <section className="bg-paper text-ink py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 flex flex-col items-center text-center space-y-6">
        <span className="rounded-full bg-sky px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-cobalt">
          404
        </span>

        <div className="w-48 sm:w-56">
          <SaazSprite
            kind="pose"
            name="shrug"
            variant="plain"
            priority
            alt="saaz shrugging at a missing page"
            className="w-full"
          />
        </div>

        <h1 className="font-display text-4xl sm:text-6xl leading-[0.98] text-ink">
          This page didn&apos;t get <span className="italic text-cobalt">noticed.</span>
        </h1>
        <p className="text-base text-graphite max-w-sm">
          Calm down — the rest of the site works fine.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <MagneticButton href="/" size="lg">
            Back home
          </MagneticButton>
          <MagneticButton href="/audit" tone="outline" size="lg">
            See the audit
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
