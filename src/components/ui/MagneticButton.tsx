'use client';

import Link from 'next/link';
import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonTone = 'cobalt' | 'white' | 'ink' | 'outline';

interface BaseProps {
  tone?: ButtonTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
}

type LinkVariant = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    external?: boolean;
  };

type ButtonVariant = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

const toneClasses: Record<ButtonTone, string> = {
  cobalt: 'bg-cobalt text-paper hover:bg-cobalt-dark',
  white: 'bg-paper text-cobalt hover:bg-sky',
  ink: 'bg-ink text-paper hover:bg-ink-soft',
  outline: 'bg-transparent text-ink border border-ink/20 hover:border-cobalt hover:text-cobalt',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-xs sm:text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export function MagneticButton(props: LinkVariant | ButtonVariant) {
  const { tone = 'cobalt', size = 'md', className, children } = props;
  const wrapRef = useRef<HTMLSpanElement>(null);

  const onMove = (event: MouseEvent<HTMLSpanElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = wrapRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (wrapRef.current) {
      wrapRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const classes = cn(
    'stepped-pill inline-flex items-center justify-center gap-2 font-semibold leading-none tracking-[-0.01em] transition-colors duration-150 cursor-pointer whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed',
    toneClasses[tone],
    sizeClasses[size],
    className,
  );

  return (
    <span
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {typeof props.href === 'string' ? (
        (() => {
          const {
            href,
            external,
            tone: _t,
            size: _s,
            className: _c,
            children: _ch,
            ...anchorProps
          } = props;
          void _t;
          void _s;
          void _c;
          void _ch;

          return external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={classes}
              {...anchorProps}
            >
              {children}
            </a>
          ) : (
            <Link href={href} className={classes} {...anchorProps}>
              {children}
            </Link>
          );
        })()
      ) : (
        (() => {
          const {
            type = 'button',
            tone: _t,
            size: _s,
            className: _c,
            children: _ch,
            ...buttonProps
          } = props;
          void _t;
          void _s;
          void _c;
          void _ch;

          return (
            <button type={type} className={classes} {...buttonProps}>
              {children}
            </button>
          );
        })()
      )}
    </span>
  );
}
