'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type BubbleTone = 'navy' | 'ink' | 'offwhite' | 'blue';

interface SaazBubbleProps {
  line: string;
  speaker?: string;
  tone?: BubbleTone;
  className?: string;
}

const toneClasses: Record<BubbleTone, { container: string; speaker: string }> = {
  navy: {
    container: 'bg-cap-navy text-offwhite border border-cap-grey/20',
    speaker: 'text-cap-grey',
  },
  ink: {
    container: 'bg-ink text-offwhite border border-cap-grey/25',
    speaker: 'text-cap-grey',
  },
  offwhite: {
    container: 'bg-offwhite text-ink border border-ink/15',
    speaker: 'text-soft-ink',
  },
  blue: {
    container: 'bg-brand-blue text-offwhite',
    speaker: 'text-offwhite/85',
  },
};

export function SaazBubble({
  line,
  speaker = 'saaz',
  tone = 'navy',
  className,
}: SaazBubbleProps) {
  const styles = toneClasses[tone];

  return (
    <motion.div
      key={line}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={cn('stepped-box inline-block max-w-sm px-4 py-3', styles.container, className)}
    >
      <p
        className={cn(
          'text-[11px] font-semibold uppercase tracking-[0.08em] mb-1',
          styles.speaker,
        )}
      >
        {speaker}
      </p>
      <p className="text-sm sm:text-[15px] font-medium leading-[1.4]">{line}</p>
    </motion.div>
  );
}
