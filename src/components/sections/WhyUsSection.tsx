import { WHY_WORK_WITH_US } from '@/content/site';
import { SAAZ_LINES } from '@/content/saaz';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-dot-matrix bg-offwhite text-ink">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:pr-12 space-y-10">
            <SectionHeader
              eyebrow="Why work with us"
              lead="Working"
              accent="with us"
              theme="light"
            />

            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {WHY_WORK_WITH_US.map((item) => (
                <div key={item.title} className="py-6 space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-soft-ink leading-[1.45]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-ink text-offwhite px-6 pt-16 pb-0 sm:px-10 lg:pt-24 flex flex-col justify-between gap-10">
            <div className="space-y-3">
              <p className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-[1.15]">
                &ldquo;{SAAZ_LINES.problem}&rdquo;
              </p>
              <p className="text-sm text-cap-grey leading-[1.45]">
                saaz, our mascot. He points out what&apos;s off in marketing. We fix
                it.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-52 sm:w-60">
                <SaazSprite
                  kind="pose"
                  name="arms-crossed"
                  variant="outlined"
                  alt="saaz standing with arms crossed"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
