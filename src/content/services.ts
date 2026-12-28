export type ServiceId =
  | 'instagram'
  | 'websites'
  | 'shops'
  | 'whatsapp'
  | 'shoots'
  | 'ads'
  | 'branding'
  | 'emails'
  | 'ai-videos';

export interface ServiceItem {
  readonly id: ServiceId;
  readonly anchor: string;
  readonly title: string;
  readonly summary: string;
  readonly status: 'confirmed' | 'to-confirm';
  readonly details: readonly string[];
  readonly saazExpression:
    | 'approves'
    | 'deadpan'
    | 'eye-roll'
    | 'eyes-closed'
    | 'not-buying-it'
    | 'reading'
    | 'really'
    | 'side-eye'
    | 'talking';
}

export const SERVICES_HEADING = {
  lead: 'Everything you need to',
  accent: 'sell online.',
  body: 'One team looks after all of it, so you can run your business.',
} as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'instagram',
    anchor: 'instagram',
    title: 'Instagram posts and reels',
    summary:
      'Fresh posts and videos every month, posted for you automatically, so your page always looks active.',
    status: 'confirmed',
    details: [
      'Planned around your product and voice, not recycled templates.',
      'Reels, carousels, and captions ready before the month starts.',
      'Scheduled and posted for you so your page never goes quiet.',
    ],
    saazExpression: 'talking',
  },
  {
    id: 'websites',
    anchor: 'websites',
    title: 'Websites',
    summary:
      "Customers can see what you sell and what it costs, even when you're closed.",
    status: 'confirmed',
    details: [
      'Designed phone-first for visitors arriving from Instagram or WhatsApp.',
      'Clear prices, products, timings, and location in plain words.',
      'Fast on mobile data and easy to update as your catalogue changes.',
    ],
    saazExpression: 'reading',
  },
  {
    id: 'shops',
    anchor: 'shops',
    title: 'Online shops',
    summary: 'Customers can place orders at any hour.',
    status: 'confirmed',
    details: [
      'Simple checkout built for Indian shoppers on phones.',
      'Clear product photos, prices, and stock visibility.',
      'Connected with WhatsApp updates so buyers know where their order is.',
    ],
    saazExpression: 'approves',
  },
  {
    id: 'whatsapp',
    anchor: 'whatsapp',
    title: 'WhatsApp automation',
    summary: 'Customers get a reply on WhatsApp even while you sleep.',
    status: 'confirmed',
    details: [
      'Answers common questions. Price, delivery, timings and stock.',
      'Shares order updates. Customers know where their order is.',
      "Follows up for you. A polite reminder to people who asked but didn't buy.",
      'Calls you when needed. Difficult questions go to a real person.',
    ],
    saazExpression: 'side-eye',
  },
  {
    id: 'shoots',
    anchor: 'shoots',
    title: 'Photo and video shoots',
    summary: 'Good photos and videos, so your business looks its best.',
    status: 'confirmed',
    details: [
      'One product, a plain background, and clean light from one direction.',
      'No flash, and nothing competing with what you sell.',
      'Sized for your website, online shop, and Instagram from one shoot.',
    ],
    saazExpression: 'approves',
  },
  {
    id: 'ads',
    anchor: 'ads',
    title: 'Google and Meta ads',
    summary: "We show them to people likely to buy. If an ad doesn't work, we stop it.",
    status: 'to-confirm',
    details: [
      'Simple targeting focused on people ready to buy.',
      'Plain-English weekly updates on what worked and what got turned off.',
    ],
    saazExpression: 'really',
  },
  {
    id: 'branding',
    anchor: 'branding',
    title: 'Logo and branding',
    summary: 'A clear logo, so your business looks its best.',
    status: 'to-confirm',
    details: [
      'Works on dark, light, phone screens, and physical packaging.',
      'A tight set of colours and fonts your whole team can follow.',
    ],
    saazExpression: 'reading',
  },
  {
    id: 'emails',
    anchor: 'emails',
    title: 'Marketing emails',
    summary: 'We remind your old customers to come back and buy again.',
    status: 'to-confirm',
    details: [
      'Short, readable messages instead of cluttered newsletters.',
      'Timed around new launches, restocks, and repeat orders.',
    ],
    saazExpression: 'deadpan',
  },
  {
    id: 'ai-videos',
    anchor: 'ai-videos',
    title: 'AI product videos',
    summary: 'Send us a photo of your product. We turn it into a video ad using AI.',
    status: 'to-confirm',
    details: [
      'Start from one clean product photo without booking a full shoot.',
      'Delivered ready to test as short vertical ads.',
    ],
    saazExpression: 'not-buying-it',
  },
];

export const CONFIRMED_SERVICES = SERVICES.filter(
  (service) => service.status === 'confirmed',
);

export const PENDING_SERVICES = SERVICES.filter(
  (service) => service.status === 'to-confirm',
);
