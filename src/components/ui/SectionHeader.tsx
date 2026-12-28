import { cn } from '@/lib/utils';
import { SteppedLabel } from './SteppedLabel';

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowTone?: 'blue' | 'ink' | 'offwhite' | 'navy';
  lead: string;
  accent?: string;
  description?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowTone,
  lead,
  accent,
  description,
  theme = 'dark',
  align = 'left',
  className,
}: SectionHeaderProps) {
  const isLight = theme === 'light';
  const resolvedEyebrowTone = eyebrowTone ?? 'blue';

  return (
    <div
      className={cn(
        'max-w-2xl space-y-4',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? <SteppedLabel tone={resolvedEyebrowTone}>{eyebrow}</SteppedLabel> : null}
      <h2
        className={cn(
          'headline-tight text-[2.25rem] sm:text-5xl',
          isLight ? 'text-ink' : 'text-offwhite',
        )}
      >
        {lead}
        {accent ? (
          <>
            {' '}
            <span className="font-italic-accent font-normal">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-base sm:text-lg leading-[1.45] max-w-xl',
            align === 'center' && 'mx-auto',
            isLight ? 'text-soft-ink' : 'text-cap-grey',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
