'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { SAAZ_LINES } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { SaazBubble } from '@/components/saaz/SaazBubble';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative bg-ink text-offwhite overflow-x-clip border-b border-cap-grey/10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pt-10 pb-0 sm:px-6 md:pt-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-8 lg:pt-12">
        <div className="lg:col-span-7 flex flex-col justify-center lg:pb-24 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="headline-tight text-[2.75rem] sm:text-6xl lg:text-[4.5rem] text-offwhite"
          >
            Your product is good. Let&apos;s get it{' '}
            <span className="font-italic-accent font-normal">noticed.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="max-w-lg text-base sm:text-lg text-cap-grey leading-[1.45]"
          >
            {SITE_CONFIG.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.14, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2"
          >
            <SteppedButton href="/free-check-up" size="lg" className="w-full sm:w-auto">
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
            <Link
              href="#problem"
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-cap-grey hover:text-offwhite transition-colors py-2"
            >
              See what we fix first
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="pt-2 lg:pt-6"
          >
            <SaazBubble line={SAAZ_LINES.hero} tone="navy" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-5 flex items-end justify-center lg:justify-end"
        >
          <div className="w-[210px] sm:w-[250px] lg:hidden">
            <SaazSprite
              kind="pose"
              name="pointing-up"
              variant="outlined"
              priority
              alt="saaz pointing up at the headline"
              className="w-full"
            />
          </div>
          <div className="hidden lg:block w-[360px] xl:w-[400px]">
            <SaazSprite
              kind="pose"
              name="pointing-left"
              variant="outlined"
              priority
              alt="saaz pointing left at the headline"
              className="w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
