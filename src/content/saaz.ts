export type SaazPose =
  | 'arms-crossed'
  | 'cap-tip'
  | 'hands-in-pockets'
  | 'holding-blank-sign'
  | 'on-his-phone'
  | 'peeking'
  | 'pointing-left'
  | 'pointing-right'
  | 'pointing-up'
  | 'shrug'
  | 'standing';

export type SaazExpression =
  | 'approves'
  | 'deadpan'
  | 'eye-roll'
  | 'eyes-closed'
  | 'not-buying-it'
  | 'reading'
  | 'really'
  | 'side-eye'
  | 'talking';

export type SaazAnimation = 'approves' | 'blink' | 'side-eye' | 'talking';

export type SaazVariant = 'plain' | 'outlined';

export interface SaazSpriteMeta {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export const SAAZ_POSES: Record<
  SaazPose,
  {
    readonly outlined: SaazSpriteMeta;
    readonly plain: SaazSpriteMeta;
  }
> = {
  'arms-crossed': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-arms-crossed.webp',
      width: 1032,
      height: 2889,
      alt: 'saaz standing with arms crossed',
    },
    plain: {
      src: '/saaz/poses/saaz-arms-crossed.webp',
      width: 984,
      height: 2841,
      alt: 'saaz standing with arms crossed',
    },
  },
  'cap-tip': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-cap-tip.webp',
      width: 1185,
      height: 2889,
      alt: 'saaz tipping his cap',
    },
    plain: {
      src: '/saaz/poses/saaz-cap-tip.webp',
      width: 1137,
      height: 2841,
      alt: 'saaz tipping his cap',
    },
  },
  'hands-in-pockets': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-hands-in-pockets.webp',
      width: 1020,
      height: 2889,
      alt: 'saaz standing with hands in pockets',
    },
    plain: {
      src: '/saaz/poses/saaz-hands-in-pockets.webp',
      width: 972,
      height: 2841,
      alt: 'saaz standing with hands in pockets',
    },
  },
  'holding-blank-sign': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-holding-blank-sign.webp',
      width: 1152,
      height: 2889,
      alt: 'saaz holding a blank sign',
    },
    plain: {
      src: '/saaz/poses/saaz-holding-blank-sign.webp',
      width: 1104,
      height: 2841,
      alt: 'saaz holding a blank sign',
    },
  },
  'on-his-phone': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-on-his-phone.webp',
      width: 1005,
      height: 2889,
      alt: 'saaz checking his phone',
    },
    plain: {
      src: '/saaz/poses/saaz-on-his-phone.webp',
      width: 957,
      height: 2841,
      alt: 'saaz checking his phone',
    },
  },
  peeking: {
    outlined: {
      src: '/saaz/poses-outlined/saaz-peeking.webp',
      width: 966,
      height: 633,
      alt: 'saaz peeking over the edge',
    },
    plain: {
      src: '/saaz/poses/saaz-peeking.webp',
      width: 918,
      height: 585,
      alt: 'saaz peeking over the edge',
    },
  },
  'pointing-left': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-pointing-left.webp',
      width: 1587,
      height: 2889,
      alt: 'saaz pointing left',
    },
    plain: {
      src: '/saaz/poses/saaz-pointing-left.webp',
      width: 1539,
      height: 2841,
      alt: 'saaz pointing left',
    },
  },
  'pointing-right': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-pointing-right.webp',
      width: 1581,
      height: 2889,
      alt: 'saaz pointing right',
    },
    plain: {
      src: '/saaz/poses/saaz-pointing-right.webp',
      width: 1533,
      height: 2841,
      alt: 'saaz pointing right',
    },
  },
  'pointing-up': {
    outlined: {
      src: '/saaz/poses-outlined/saaz-pointing-up.webp',
      width: 1161,
      height: 2889,
      alt: 'saaz pointing up',
    },
    plain: {
      src: '/saaz/poses/saaz-pointing-up.webp',
      width: 1113,
      height: 2841,
      alt: 'saaz pointing up',
    },
  },
  shrug: {
    outlined: {
      src: '/saaz/poses-outlined/saaz-shrug.webp',
      width: 1950,
      height: 2889,
      alt: 'saaz shrugging',
    },
    plain: {
      src: '/saaz/poses/saaz-shrug.webp',
      width: 1902,
      height: 2841,
      alt: 'saaz shrugging',
    },
  },
  standing: {
    outlined: {
      src: '/saaz/poses-outlined/saaz-standing.webp',
      width: 942,
      height: 2889,
      alt: 'saaz standing still',
    },
    plain: {
      src: '/saaz/poses/saaz-standing.webp',
      width: 894,
      height: 2841,
      alt: 'saaz standing still',
    },
  },
};

export const SAAZ_EXPRESSIONS: Record<
  SaazExpression,
  {
    readonly outlined: SaazSpriteMeta;
    readonly plain: SaazSpriteMeta;
  }
> = {
  approves: {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-approves.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz approving',
    },
    plain: {
      src: '/saaz/expressions/saaz-approves.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz approving',
    },
  },
  deadpan: {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-deadpan.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz with a deadpan look',
    },
    plain: {
      src: '/saaz/expressions/saaz-deadpan.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz with a deadpan look',
    },
  },
  'eye-roll': {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-eye-roll.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz rolling his eyes',
    },
    plain: {
      src: '/saaz/expressions/saaz-eye-roll.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz rolling his eyes',
    },
  },
  'eyes-closed': {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-eyes-closed.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz with eyes closed',
    },
    plain: {
      src: '/saaz/expressions/saaz-eyes-closed.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz with eyes closed',
    },
  },
  'not-buying-it': {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-not-buying-it.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz looking unconvinced',
    },
    plain: {
      src: '/saaz/expressions/saaz-not-buying-it.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz looking unconvinced',
    },
  },
  reading: {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-reading.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz reading carefully',
    },
    plain: {
      src: '/saaz/expressions/saaz-reading.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz reading carefully',
    },
  },
  really: {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-really.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz looking skeptical',
    },
    plain: {
      src: '/saaz/expressions/saaz-really.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz looking skeptical',
    },
  },
  'side-eye': {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-side-eye.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz giving side-eye',
    },
    plain: {
      src: '/saaz/expressions/saaz-side-eye.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz giving side-eye',
    },
  },
  talking: {
    outlined: {
      src: '/saaz/expressions-outlined/saaz-talking.webp',
      width: 1184,
      height: 1284,
      alt: 'saaz talking',
    },
    plain: {
      src: '/saaz/expressions/saaz-talking.webp',
      width: 1136,
      height: 1236,
      alt: 'saaz talking',
    },
  },
};

export const SAAZ_ANIMATIONS: Record<SaazAnimation, SaazSpriteMeta> = {
  approves: {
    src: '/saaz/animated/saaz-approves.gif',
    width: 936,
    height: 984,
    alt: 'saaz approving animation',
  },
  blink: {
    src: '/saaz/animated/saaz-blink.gif',
    width: 936,
    height: 984,
    alt: 'saaz blinking animation',
  },
  'side-eye': {
    src: '/saaz/animated/saaz-side-eye.gif',
    width: 936,
    height: 984,
    alt: 'saaz glancing sideways animation',
  },
  talking: {
    src: '/saaz/animated/saaz-talking.gif',
    width: 936,
    height: 984,
    alt: 'saaz talking animation',
  },
};

export const SAAZ_PROFILES = {
  blue: {
    src: '/saaz/profile-picture/saaz-profile-blue.webp',
    width: 1080,
    height: 1080,
    alt: 'saaz on brand blue background',
  },
  dark: {
    src: '/saaz/profile-picture/saaz-profile-dark.webp',
    width: 1080,
    height: 1080,
    alt: 'saaz on dark ink background',
  },
} as const;

export interface SampleReel {
  readonly id: string;
  readonly title: string;
  readonly shopLabel: string;
  readonly caption: string;
  readonly durationLabel: string;
  readonly src: string;
}

export const SAMPLE_REELS: readonly SampleReel[] = [
  {
    id: 'food-hunt',
    title: 'Tawa Titli — Dosa Shop',
    shopLabel: 'Sample work · fictional shop',
    caption: 'The food did everything right. We fixed the sign, photos, menu, and website.',
    durationLabel: '0:42',
    src: '/reels/saaz-reel-food-hunt-preview.mp4',
  },
  {
    id: 'lamp-shop',
    title: 'The Lamp Shop',
    shopLabel: 'Sample work · fictional shop',
    caption: 'A brilliant shop right behind me. Most people walked straight past it.',
    durationLabel: '0:15',
    src: '/reels/saaz-you-didnt-notice-preview.mp4',
  },
];

export const SAAZ_LINES = {
  hero: "I'm saaz. I spot what's stopping people from buying.",
  problem: 'Nice ad. Which brand was it for?',
  moment: 'Solid product. Shame the ad kept it a secret.',
  bestPhoto: 'Your best photo is the ninth one. Nobody gets to nine.',
  bookingReady: 'Twenty minutes. One real fix. Yours to keep.',
  bookingDone: 'Noticed.',
  notFound: "Even I didn't notice this page.",
  servicesDefault: 'Hover a service. I have thoughts.',
  servicesById: {
    instagram: 'Consistent beats loud. Every time.',
    websites: 'If they cannot see the price, they leave.',
    shops: 'Your shop should not sleep when you do.',
    whatsapp: 'Fast replies close orders. Late ones do not.',
    shoots: 'Good lighting fixes half the page.',
    ads: 'If the ad stops working, we turn it off.',
    branding: 'One clear mark beats three busy ones.',
    emails: 'Your best next customer already bought once.',
    'ai-videos': 'One clean photo in. A video ad out.',
  },
} as const;
