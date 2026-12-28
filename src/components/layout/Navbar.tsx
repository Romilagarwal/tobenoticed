'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/content/site';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-200',
        scrolled || menuOpen
          ? 'bg-ink/95 backdrop-blur-sm border-b border-cap-grey/15'
          : 'bg-ink border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="tobenoticed home"
          className="inline-flex items-center shrink-0"
        >
          <Image
            src="/brand/wordmark-for-dark.svg"
            alt={SITE_CONFIG.name}
            width={136}
            height={28}
            priority
            unoptimized
            className="h-6 sm:h-7 w-auto"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive ? 'text-offwhite' : 'text-cap-grey hover:text-offwhite',
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {scrolled || pathname !== '/' ? (
            <SteppedButton href="/free-check-up" size="sm">
              {SITE_CONFIG.primaryCtaLabel}
            </SteppedButton>
          ) : null}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center text-offwhite cursor-pointer"
        >
          {menuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-cap-grey/15 bg-ink shadow-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pt-5 pb-7">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'py-3 text-lg font-semibold tracking-[-0.02em] border-b border-cap-grey/10',
                      isActive ? 'text-offwhite' : 'text-cap-grey hover:text-offwhite',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <SteppedButton
                href="/free-check-up"
                onClick={() => setMenuOpen(false)}
                className="mt-4 w-full"
              >
                {SITE_CONFIG.primaryCtaLabel}
              </SteppedButton>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
