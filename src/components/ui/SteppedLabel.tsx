import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type LabelTone = 'blue' | 'ink' | 'offwhite' | 'navy';

interface SteppedLabelProps {
  tone?: LabelTone;
  className?: string;
  children: ReactNode;
}

const toneClasses: Record<LabelTone, string> = {
  blue: 'bg-brand-blue text-offwhite',
  ink: 'bg-ink text-offwhite',
  offwhite: 'bg-offwhite text-ink',
  navy: 'bg-cap-navy text-offwhite',
};

export function SteppedLabel({ tone = 'blue', className, children }: SteppedLabelProps) {
  return (
    <span
      className={cn(
        'stepped-box-sm inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] leading-none',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
