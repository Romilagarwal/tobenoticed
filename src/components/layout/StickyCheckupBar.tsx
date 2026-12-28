'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { buildWhatsAppUrl } from '@/lib/utils';
import { trackCheckup } from '@/lib/analytics';

export function StickyCheckupBar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!isVisible || pathname === '/free-check-up') {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cap-grey/15 bg-ink/95 px-4 py-3 backdrop-blur-sm md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <SteppedButton href="/free-check-up" size="sm" className="flex-1 py-3">
          {SITE_CONFIG.primaryCtaLabel}
        </SteppedButton>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
          onClick={() => trackCheckup('whatsapp', 'sticky-bar')}
          className="stepped-box-sm inline-flex h-10 w-10 shrink-0 items-center justify-center bg-cap-navy text-offwhite border border-cap-grey/25 hover:border-brand-blue transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
