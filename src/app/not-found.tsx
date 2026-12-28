import { SAAZ_LINES } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export default function NotFound() {
  return (
    <section className="bg-ink text-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center space-y-8">
        <SteppedLabel tone="blue">404</SteppedLabel>

        <div className="w-56 sm:w-64">
          <SaazSprite
            kind="pose"
            name="shrug"
            variant="outlined"
            priority
            alt="saaz shrugging at a missing page"
            className="w-full"
          />
        </div>

        <div className="space-y-3">
          <h1 className="headline-tight text-4xl sm:text-5xl text-offwhite">
            {SAAZ_LINES.notFound}
          </h1>
          <p className="text-base text-cap-grey max-w-md mx-auto leading-[1.45]">
            That link does not exist. Let&apos;s get you back to the parts that work.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <SteppedButton href="/" size="lg">
            Back to home
          </SteppedButton>
          <SteppedButton href="/free-check-up" variant="offwhite" size="lg">
            Get a free check-up
          </SteppedButton>
        </div>
      </div>
    </section>
  );
}
