'use client';

import { motion } from 'framer-motion';
import { SAAZ_LINES } from '@/content/saaz';
import { SaazSprite } from '@/components/saaz/SaazSprite';

export function SaazMomentSection() {
  return (
    <section
      id="saaz-moment"
      className="bg-dot-matrix bg-offwhite text-ink pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative bg-ink text-offwhite px-6 py-16 sm:px-12 sm:py-24 lg:px-16 text-center shadow-[0_30px_80px_rgba(11,12,18,0.28)]"
        >
          <div className="absolute left-1/2 -top-14 sm:-top-16 -translate-x-1/2 w-24 sm:w-28">
            <SaazSprite
              kind="pose"
              name="peeking"
              variant="outlined"
              alt="saaz peeking over the top edge"
              className="w-full"
            />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-electric-cyan mb-6">
            saaz
          </p>
          <blockquote className="headline-tight text-[2rem] sm:text-5xl lg:text-[3.75rem] text-offwhite max-w-3xl mx-auto">
            &ldquo;{SAAZ_LINES.moment.split('. ')[0]}.{' '}
            <span className="font-italic-accent font-normal text-electric-cyan">
              {SAAZ_LINES.moment.split('. ')[1]}
            </span>
            &rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
