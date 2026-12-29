import type { Metadata } from 'next';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { buildEmailUrl, buildInstagramUrl, buildWhatsAppUrl } from '@/lib/utils';
import { SelfCheckScene } from '@/components/sections/SelfCheckScene';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Send your business name and city and say "audit this shop" to book a free 20-minute check-up.',
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl('Audit this shop: ');
  const instagramUrl = buildInstagramUrl();
  const emailUrl = buildEmailUrl('Audit this shop');

  return (
    <>
      <section className="bg-paper text-ink py-16 sm:py-24 border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              Contact
            </p>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] text-ink">
              Send your shop name and say{' '}
              <span className="italic text-cobalt">&ldquo;audit this shop.&rdquo;</span>
            </h1>
            <p className="text-base sm:text-lg text-graphite leading-[1.5]">
              We look properly before replying. The 20-minute call and one 15-minute fix
              are free to keep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[1.5rem] bg-cobalt text-paper p-7 space-y-3 hover:bg-cobalt-dark transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <p className="font-bold text-xl">WhatsApp</p>
                <p className="text-sm text-paper/90">
                  Opens with &ldquo;Audit this shop:&rdquo; already typed.
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] pt-2">
                  Message now
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-line bg-ice p-7 space-y-2">
                <MessageCircle className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <p className="font-bold text-xl text-ink">WhatsApp</p>
                <p className="text-sm text-graphite">
                  Set <code className="font-mono text-xs">NEXT_PUBLIC_WHATSAPP</code> in
                  Vercel to activate this button.
                </p>
              </div>
            )}

            {instagramUrl ? (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[1.5rem] border border-line bg-paper p-7 space-y-3 hover:border-cobalt transition-colors"
              >
                <Instagram className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <p className="font-bold text-xl text-ink">Instagram</p>
                <p className="text-sm text-graphite">
                  DM @{SITE_CONFIG.contact.instagram} with your shop name and city.
                </p>
              </a>
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-line bg-ice p-7 space-y-2">
                <Instagram className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <p className="font-bold text-xl text-ink">Instagram</p>
                <p className="text-sm text-graphite">
                  Set <code className="font-mono text-xs">NEXT_PUBLIC_INSTAGRAM</code> in
                  Vercel to activate this button.
                </p>
              </div>
            )}

            {emailUrl ? (
              <a
                href={emailUrl}
                className="group rounded-[1.5rem] border border-line bg-paper p-7 space-y-3 hover:border-cobalt transition-colors"
              >
                <Mail className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <p className="font-bold text-xl text-ink">Email</p>
                <p className="text-sm text-graphite">{SITE_CONFIG.contact.email}</p>
              </a>
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-line bg-ice p-7 space-y-2">
                <Mail className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <p className="font-bold text-xl text-ink">Email</p>
                <p className="text-sm text-graphite">
                  Set <code className="font-mono text-xs">NEXT_PUBLIC_EMAIL</code> in
                  Vercel to activate this button.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <SelfCheckScene />
    </>
  );
}
