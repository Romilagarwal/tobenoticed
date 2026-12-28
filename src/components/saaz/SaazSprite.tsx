import Image from 'next/image';
import {
  SAAZ_ANIMATIONS,
  SAAZ_EXPRESSIONS,
  SAAZ_POSES,
  type SaazAnimation,
  type SaazExpression,
  type SaazPose,
  type SaazVariant,
} from '@/content/saaz';
import { cn } from '@/lib/utils';

type SaazSpriteProps =
  | {
      kind: 'pose';
      name: SaazPose;
      variant?: SaazVariant;
      alt?: string;
      priority?: boolean;
      className?: string;
    }
  | {
      kind: 'expression';
      name: SaazExpression;
      variant?: SaazVariant;
      alt?: string;
      priority?: boolean;
      className?: string;
    }
  | {
      kind: 'animation';
      name: SaazAnimation;
      alt?: string;
      priority?: boolean;
      className?: string;
    };

export function SaazSprite(props: SaazSpriteProps) {
  const { priority = false, className } = props;

  const meta =
    props.kind === 'pose'
      ? SAAZ_POSES[props.name][props.variant ?? 'outlined']
      : props.kind === 'expression'
        ? SAAZ_EXPRESSIONS[props.name][props.variant ?? 'outlined']
        : SAAZ_ANIMATIONS[props.name];

  return (
    <Image
      src={meta.src}
      alt={props.alt ?? meta.alt}
      width={meta.width}
      height={meta.height}
      priority={priority}
      decoding={priority ? 'sync' : 'async'}
      unoptimized
      draggable={false}
      className={cn('pixel-art select-none pointer-events-none block h-auto', className)}
    />
  );
}
