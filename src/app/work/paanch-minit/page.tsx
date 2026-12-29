import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAANCH_MINIT_SLIDES } from '@/content/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata: Metadata = {
  title: 'paanch minit — Sample Campaign',
  description:
    'A fictional chakna brand taken from a name and packets to campaign visuals, a website, and a WhatsApp late-fee mechanic.',
};

export default function PaanchMinitPage() {
  return (
    <>
      <section className="bg-ink text-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-paper/75 hover:text-paper transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back home
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block rounded-full bg-cobalt px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                Sample campaign · Made-up brand
              </span>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-paper">
                One late friend. One whole <span className="italic text-sky">brand.</span>
              </h1>
              <p className="max-w-lg text-base sm:text-lg text-paper/80 leading-[1.55]">
                paanch minit is a chakna brand we made up, then took from a name to a
                website and a WhatsApp order mechanic.
              </p>
              <p className="text-xs text-paper/65 max-w-md">
                Disclaimer: This is sample work. paanch minit, its prices, and Rohan
                are made up, and the food photos were made with AI.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-paper/15 aspect-[4/5] max-w-[440px] lg:ml-auto">
                <Image
                  src="/work/paanch-minit/01-cover.webp"
                  alt="paanch minit cover packets"
                  width={1080}
                  height={1351}
                  priority
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-24 sm:space-y-32">
          {PAANCH_MINIT_SLIDES.map((slide, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article
                key={slide.id}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 css-view-rise"
              >
                <div
                  className={
                    flip
                      ? 'lg:col-span-6 lg:order-2 space-y-4'
                      : 'lg:col-span-6 space-y-4'
                  }
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
                    {String(idx + 1).padStart(2, '0')} · {slide.eyebrow}
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-ink">
                    {slide.title}
                  </h2>
                  <p className="text-base sm:text-lg text-graphite max-w-md leading-[1.55]">
                    {slide.body}
                  </p>
                </div>

                <div className={flip ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'}>
                  <div className="overflow-hidden rounded-[1.75rem] border border-line bg-ice shadow-[0_18px_48px_rgba(13,15,22,0.08)] max-w-[520px] mx-auto">
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      width={slide.width}
                      height={slide.height}
                      unoptimized
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-ice text-ink py-16 sm:py-24 border-t border-line">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
            Your turn
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[0.96] text-ink">
            Tell us what you sell. We&apos;ll find the{' '}
            <span className="italic text-cobalt">story</span> in it.
          </h2>
          <p className="text-base text-graphite max-w-md mx-auto">
            Start with a free 20-minute check-up. No prices on the page, no pitch deck.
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
