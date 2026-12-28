import { SAAZ_LINES } from '@/content/saaz';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export function SaazMomentSection() {
  return (
    <section
      id="saaz-moment"
      className="bg-offwhite text-ink pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative bg-ink text-offwhite px-6 py-16 sm:px-12 sm:py-24 lg:px-16 text-center">
          <div className="absolute left-1/2 -top-14 sm:-top-16 -translate-x-1/2 w-24 sm:w-28">
            <SaazSprite
              kind="pose"
              name="peeking"
              variant="outlined"
              alt="saaz peeking over the top edge"
              className="w-full"
            />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cap-grey mb-6">
            saaz
          </p>
          <blockquote className="headline-tight text-[2rem] sm:text-5xl lg:text-[3.75rem] text-offwhite max-w-3xl mx-auto">
            &ldquo;{SAAZ_LINES.moment.split('. ')[0]}.{' '}
            <span className="font-italic-accent font-normal">
              {SAAZ_LINES.moment.split('. ')[1]}
            </span>
            &rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
