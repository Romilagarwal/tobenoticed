'use client';

import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'blue' | 'offwhite' | 'ink';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type LinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    external?: boolean;
  };

const variantClasses: Record<ButtonVariant, string> = {
  blue: 'bg-brand-blue text-offwhite hover:bg-brand-blue-hover focus-visible:outline-offwhite',
  offwhite: 'bg-offwhite text-ink hover:bg-cap-grey focus-visible:outline-brand-blue',
  ink: 'bg-ink text-offwhite hover:bg-cap-navy focus-visible:outline-brand-blue',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
};

export function SteppedButton(props: ButtonProps | LinkProps) {
  const { variant = 'blue', size = 'md', className, children } = props;

  const classes = cn(
    'stepped-box inline-flex items-center justify-center gap-2 font-semibold leading-none tracking-[-0.01em] transition-colors duration-150 cursor-pointer whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (typeof props.href === 'string') {
    const {
      href,
      external,
      variant: _variant,
      size: _size,
      className: _className,
      children: _children,
      ...anchorProps
    } = props;
    void _variant;
    void _size;
    void _className;
    void _children;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    type = 'button',
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;
  void _variant;
  void _size;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
