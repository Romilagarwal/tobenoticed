'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_CONFIG } from '@/content/site';
import { PixelEye } from '@/components/ui/PixelEye';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-paper/95 border-b border-line">
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="tobenoticed home"
              className="inline-flex items-center shrink-0"
            >
              <Image
                src="/brand/wordmark-for-light.svg"
                alt={SITE_CONFIG.name}
                width={136}
                height={28}
                priority
                unoptimized
                className="h-6 sm:h-7 w-auto"
              />
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href.startsWith('/work') && pathname.startsWith('/work'));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                      active
                        ? 'text-cobalt'
                        : 'text-graphite hover:text-ink',
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton href="/#check" size="sm">
                Check my business
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="eye-menu"
              aria-label={menuOpen ? 'Close menu' : 'Look around menu'}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink hover:border-cobalt transition-colors cursor-pointer"
            >
              <PixelEye
                size={22}
                tone="on-light"
                trackPointer={!menuOpen}
                className={cn(
                  'transition-transform duration-200',
                  menuOpen && 'scale-y-[0.22]',
                )}
              />
              <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Look around'}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="eye-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-cobalt text-paper pt-28 pb-10 px-6 sm:px-10 lg:px-14"
        >
          <nav className="mx-auto flex w-full max-w-[1280px] flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.98] hover:italic transition-all"
            >
              Home
            </Link>
            <Link
              href="/work/paanch-minit"
              onClick={() => setMenuOpen(false)}
              className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.98] hover:italic transition-all"
            >
              Sample Work
            </Link>
            <Link
              href="/audit"
              onClick={() => setMenuOpen(false)}
              className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.98] hover:italic transition-all"
            >
              The 6-Point Audit
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.98] hover:italic transition-all"
            >
              Contact
            </Link>
          </nav>

          <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-t border-paper/25 pt-6 text-sm text-paper/90">
            <p>{SITE_CONFIG.tagline}</p>
            <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.12em]">
              <Link href="/privacy" onClick={() => setMenuOpen(false)} className="hover:underline">
                Privacy
              </Link>
              <Link href="/terms" onClick={() => setMenuOpen(false)} className="hover:underline">
                Terms
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
