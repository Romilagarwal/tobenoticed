import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SITE_CONFIG } from '@/content/site';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(customMessage ?? SITE_CONFIG.contact.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildEmailUrl(subject?: string): string {
  const encodedSubject = encodeURIComponent(subject ?? SITE_CONFIG.contact.emailSubject);
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodedSubject}`;
}
