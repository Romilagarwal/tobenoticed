export type CheckupChannel = 'whatsapp' | 'instagram' | 'email' | 'form';

interface CheckupEventPayload {
  channel: CheckupChannel;
  source: string;
  timestamp: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    posthog?: {
      capture: (event: string, properties?: Record<string, unknown>) => void;
    };
  }
}

export function trackCheckup(channel: CheckupChannel, source = 'unknown'): void {
  if (typeof window === 'undefined') return;

  const payload: CheckupEventPayload = {
    channel,
    source,
    timestamp: new Date().toISOString(),
  };

  window.posthog?.capture('checkup_tap', { ...payload });
  window.gtag?.('event', 'checkup_tap', {
    event_category: 'conversion',
    event_label: channel,
    source,
  });

  if (process.env.NODE_ENV !== 'production') {
    console.info('[analytics:checkup_tap]', payload);
  }
}
