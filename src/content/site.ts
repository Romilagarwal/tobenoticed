const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP?.trim() ?? '';
const rawInstagram = process.env.NEXT_PUBLIC_INSTAGRAM?.trim() ?? '';
const rawEmail = process.env.NEXT_PUBLIC_EMAIL?.trim() ?? '';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? '';

export const SITE_CONFIG = {
  name: 'tobenoticed',
  tagline: "Your product is good. Let's get it noticed.",
  heroHeadline: 'You make the product. We get it noticed.',
  heroSubline:
    'Story, creatives and selling for brands that deserve a second look.',
  description:
    'Good products lose to louder ones every day. We inspect your brand properly before anything is made — so being good is enough to get noticed.',
  url: rawSiteUrl || 'https://tobenoticed.vercel.app',
  showSampleReels: process.env.NEXT_PUBLIC_SHOW_SAMPLE_REELS === 'true',
  contact: {
    whatsapp: rawWhatsapp,
    whatsappConfigured: rawWhatsapp.length > 0,
    instagram: rawInstagram.replace(/^@/, ''),
    instagramConfigured: rawInstagram.length > 0,
    email: rawEmail,
    emailConfigured: rawEmail.length > 0,
    hoursLabel: '10:00 – 20:00 IST',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/work/paanch-minit' },
  { label: 'Audit', href: '/audit' },
  { label: 'Contact', href: '/contact' },
] as const;

export const PILLARS = [
  {
    id: 'story',
    index: '01',
    title: 'Story',
    punchline: 'Say it like only you can.',
    summary: 'What the brand stands for and how it talks.',
    items: [
      'Brand voice, tone, and sharp positioning lines',
      'Product story that explains why it matters in seconds',
      'Clear offer structure without confusing jargon',
    ],
  },
  {
    id: 'creatives',
    index: '02',
    title: 'Creatives',
    punchline: 'Made to stop the thumb.',
    summary: 'Reels, videos, posts and campaigns.',
    items: [
      'Short-form reels and visual campaign concepts',
      'Clean product photography direction (one product, clear light)',
      'Consistent posts built around the product — never noise',
    ],
  },
  {
    id: 'selling',
    index: '03',
    title: 'Selling',
    punchline: 'Likes are nice. Orders pay rent.',
    summary: 'Website, online shop and WhatsApp automation.',
    items: [
      'Phone-first websites and online shops built to convert taps',
      'WhatsApp replies for price, stock, delivery, and follow-ups',
      'Clean handover to a real person for unusual questions',
    ],
  },
] as const;

export const AUDIT_AREAS = [
  {
    id: 'buying',
    index: '01',
    title: 'Buying',
    tag: 'Most important',
    checks: [
      'Can you order without getting stuck? How many taps?',
      'Do the order and WhatsApp buttons go to the right place?',
      'Are price, size, delivery charge, delivery time and payment options clear?',
    ],
  },
  {
    id: 'website',
    index: '02',
    title: 'Website',
    tag: 'First impression',
    checks: [
      'Is it clear in the first few seconds what they sell and what to do next?',
      'Do all pages and links open?',
      'Are the photos and reviews real, with no template text left in?',
    ],
  },
  {
    id: 'instagram',
    index: '03',
    title: 'Instagram',
    tag: 'Social',
    checks: [
      'Does the bio say what, where and how to order? Does its link work?',
      'When was the last post, and how often do they post?',
      'Do posts show prices? Are comments answered?',
    ],
  },
  {
    id: 'google',
    index: '04',
    title: 'Google',
    tag: 'Search & Maps',
    checks: [
      'Do they show up when you search their name and city, or their product?',
      'Is the Maps listing right: hours, phone, photos, website?',
      "What's their rating, how many reviews, and do they reply?",
    ],
  },
  {
    id: 'whatsapp',
    index: '05',
    title: 'WhatsApp & follow-up',
    tag: 'Asked on call',
    checks: [
      'How fast do they reply, and who does it?',
      'Do they contact old customers again?',
    ],
  },
  {
    id: 'benchmarks',
    index: '06',
    title: 'Two similar businesses',
    tag: 'Internal note',
    checks: [
      'What does each do better? Kept strictly for our own context — never roasted publicly.',
    ],
  },
] as const;

export const PRIORITY_ORDER = [
  "Can't order",
  "Can't trust",
  "Can't find",
  'Not reminded to return',
] as const;

export const CALL_TIMELINE = [
  { minutes: '0–3', step: 'Ask what sells most and where orders come from' },
  { minutes: '3–5', step: "Say what's good" },
  { minutes: '5–12', step: 'Show the three problems' },
  { minutes: '12–17', step: 'Do the free fix together' },
  { minutes: '17–20', step: 'Agree the next step and a date' },
] as const;

export const SELF_CHECK_ITEMS = [
  {
    id: 'order',
    label: 'I can order in a few taps and see the price.',
    fix: 'Make ordering and prices obvious on the first screen.',
  },
  {
    id: 'trust',
    label: 'There are real photos and real reviews.',
    fix: 'Replace generic or unclear visuals with real product proof.',
  },
  {
    id: 'find',
    label: 'You show up when someone searches.',
    fix: 'Fix your Google listing, bio link, and search basics.',
  },
  {
    id: 'return',
    label: 'Old customers hear from you again.',
    fix: 'Set up simple WhatsApp follow-ups so buyers come back.',
  },
] as const;

export const SELF_CHECK_SIGNS: Record<number, string> = {
  0: 'Good. Nowhere to go but up.',
  1: 'One down. Three leaks.',
  2: 'Half open. Half hidden.',
  3: 'So close it hurts.',
  4: "Fine. Now let's get you seen.",
};

export const PAANCH_MINIT_SLIDES = [
  {
    id: 'idea',
    src: '/work/paanch-minit/02-idea.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'The idea',
    title: "Everyone has a friend who's five minutes away.",
    body: 'By the time they arrive, the chakna is over. So we let the empty bowl sell the snack.',
  },
  {
    id: 'name-logo',
    src: '/work/paanch-minit/03-name-logo.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'The name & logo',
    title: 'Named after the lie every late friend tells.',
    body: 'The first i is dotted with a peanut. On the second, only crumbs are left.',
  },
  {
    id: 'packets',
    src: '/work/paanch-minit/04-packets.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'The packets',
    title: 'A packet that tells the time.',
    body: 'Sixty stripes for sixty minutes, and a bowl with five minutes already eaten. Each flavour gets its own excuse.',
  },
  {
    id: 'campaign-1',
    src: '/work/paanch-minit/05-campaign-1.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'Campaign picture 1',
    title: 'Chakna waits for no one.',
    body: 'Sample visual showing how the campaign stops the scroll in one second.',
  },
  {
    id: 'campaign-2',
    src: '/work/paanch-minit/06-campaign-2.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'Campaign picture 2',
    title: 'Five minutes away is too far.',
    body: 'The lockscreen joke carries the exact same timeline straight from the bowl.',
  },
  {
    id: 'website',
    src: '/work/paanch-minit/07-website.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'The website',
    title: 'The joke carries on online.',
    body: 'The front page opens with the campaign line and goes straight to the packets.',
  },
  {
    id: 'late-fee',
    src: '/work/paanch-minit/08-late-fee.webp',
    width: 1080,
    height: 1351,
    eyebrow: 'The late fee',
    title: 'Late friends pay a late fee.',
    body: 'Send them a link on WhatsApp. They buy the next packet, and the brand gets a sale from the joke.',
  },
] as const;
