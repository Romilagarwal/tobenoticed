import { PixelEye } from '@/components/ui/PixelEye';
import { cn } from '@/lib/utils';

const ITEMS = [
  'We look before we speak',
  'Fix lost sales first',
  'Zero buzzwords',
  'Built for phones first',
  'Direct with Arjun',
  'Ask saaz',
];

interface MarqueeTickerProps {
  tone?: 'blue' | 'ink';
  className?: string;
}

export function MarqueeTicker({ tone = 'blue', className }: MarqueeTickerProps) {
  const isBlue = tone === 'blue';

  return (
    <div
      className={cn(
        'marquee-wrap w-full overflow-hidden border-y py-3.5 select-none',
        isBlue
          ? 'bg-brand-blue border-offwhite/15 text-offwhite'
          : 'bg-ink-soft border-offwhite/10 text-offwhite',
        className,
      )}
    >
      <div className="marquee-track flex items-center gap-8 pr-8">
        {[...ITEMS, ...ITEMS].map((text, index) => (
          <div
            key={`${text}-${index}`}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
              {text}
            </span>
            <PixelEye size={18} tone="on-blue" />
          </div>
        ))}
      </div>
    </div>
  );
}
