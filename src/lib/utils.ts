import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SITE_CONFIG } from '@/content/site';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(message?: string): string | null {
  if (!SITE_CONFIG.contact.whatsappConfigured) return null;
  const digits = SITE_CONFIG.contact.whatsapp.replace(/[^\d]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    message ?? "Hi tobenoticed, I'd like the free 20-minute check-up. My business is ",
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildInstagramUrl(): string | null {
  if (!SITE_CONFIG.contact.instagramConfigured) return null;
  return `https://instagram.com/${SITE_CONFIG.contact.instagram}`;
}

export function buildEmailUrl(subject?: string): string | null {
  if (!SITE_CONFIG.contact.emailConfigured) return null;
  const encodedSubject = encodeURIComponent(subject ?? 'Audit this shop');
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodedSubject}`;
}
