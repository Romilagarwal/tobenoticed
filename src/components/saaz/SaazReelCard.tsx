'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { type SampleReel } from '@/content/saaz';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from './SaazSprite';

interface SaazReelCardProps {
  reel: SampleReel;
  expression: 'side-eye' | 'approves';
}

export function SaazReelCard({ reel, expression }: SaazReelCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="bg-cap-navy border border-cap-grey/15 overflow-hidden flex flex-col">
      <div className="relative aspect-[9/14] w-full bg-ink flex flex-col justify-between">
        {isPlaying ? (
          <>
            <video
              src={reel.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={reel.title}
              className="h-full w-full object-cover bg-ink"
            />
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              aria-label={`Close ${reel.title} video`}
              className="stepped-box-sm absolute top-3 right-3 inline-flex items-center gap-1 bg-ink/90 px-3 py-1.5 text-xs font-semibold text-offwhite hover:bg-brand-blue transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Close
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${reel.title} (${reel.durationLabel})`}
            className="group relative flex h-full w-full flex-col justify-between p-5 text-left cursor-pointer focus-visible:outline-offset-[-3px]"
          >
            <div className="flex items-start justify-between gap-2 z-10">
              <SteppedLabel tone="blue">{reel.durationLabel}</SteppedLabel>
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-cap-grey">
                Tap to play
              </span>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 my-4">
              <div className="w-40 sm:w-44 transition-transform duration-200 group-hover:-translate-y-1">
                <SaazSprite kind="expression" name={expression} variant="outlined" />
              </div>
              <span className="stepped-box mt-4 inline-flex items-center gap-2 bg-brand-blue px-5 py-2.5 text-sm font-semibold text-offwhite transition-colors group-hover:bg-brand-blue-hover">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Play reel
              </span>
            </div>

            <div className="z-10">
              <p className="text-xs font-medium text-cap-grey">{reel.shopLabel}</p>
            </div>
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-1.5 border-t border-cap-grey/15">
        <p className="text-lg font-bold tracking-[-0.02em] text-offwhite leading-tight">
          {reel.title}
        </p>
        <p className="text-sm text-cap-grey leading-[1.45]">{reel.caption}</p>
      </div>
    </article>
  );
}
