export const SITE_CONFIG = {
  name: 'tobenoticed',
  founder: 'Arjun',
  tagline: "Your product is good. Let's get it noticed.",
  description:
    'We help good businesses find more customers online, with simple marketing and smart AI.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tobenoticed.in',
  country: 'India',
  primaryCtaLabel: 'Get a free check-up',
  checkupDuration: '20 minutes',
  contact: {
    whatsappNumber: '+919800000000',
    whatsappDisplay: '+91 98000 00000',
    whatsappPrefill:
      'Hi Arjun, I would like to book the free 20-minute check-up for my business.',
    instagramHandle: 'tobenoticed.in',
    instagramUrl: 'https://instagram.com/tobenoticed.in',
    email: 'hello@tobenoticed.in',
    emailSubject: 'Free 20-minute check-up',
  },
  isPlaceholderContact: true,
} as const;

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/free-check-up' },
];

export const FOOTER_LEGAL_LINKS: readonly NavItem[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Free 20-minute check-up',
    body: 'We look at what is missing online and give you one clear thing you can fix today. It is yours to keep whether you hire us or not.',
    pose: 'reading' as const,
  },
  {
    step: '02',
    title: 'Fix lost sales first',
    body: 'Before making anything new, we find what is stopping people from buying and fix that first.',
    pose: 'pointing-right' as const,
  },
  {
    step: '03',
    title: 'Add only what helps',
    body: 'Posts, website, shop, shoots, or WhatsApp replies — only the pieces your business actually needs.',
    pose: 'approves' as const,
  },
] as const;

export const WHY_WORK_WITH_US = [
  {
    title: 'We fix lost sales first.',
    body: 'We start with what is stopping people from buying from you.',
  },
  {
    title: 'You work with Arjun.',
    body: 'You talk directly to the person who runs the agency.',
  },
  {
    title: 'Updates you can understand.',
    body: 'What worked, what did not, and what we do next. No long reports.',
  },
  {
    title: 'Built around your business.',
    body: 'Family businesses, fashion brands and online shops each get their own plan.',
  },
] as const;

export const AUDIENCE_CARDS = [
  {
    group: 'Growing brands, including fashion',
    thought: '“Our product is better than our page.”',
    answer: "Then let's make the page as good as the product.",
  },
  {
    group: 'Established family businesses',
    thought: '“We have run on word of mouth for years. Why change?”',
    answer: 'People already trust you. We help new customers find out why.',
  },
  {
    group: 'Online sellers',
    thought: '“I do not have time to post and reply all day.”',
    answer: "You run the business. We'll look after the posts and the replies.",
  },
  {
    group: 'Creators',
    thought: '“I do not want to look like an ad.”',
    answer: "We start with what you'd say anyway.",
  },
  {
    group: 'Anyone let down before',
    thought: '“We paid for marketing and got posts.”',
    answer: "We start with why people aren't buying.",
  },
] as const;
