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

export const SAAZ_POSES: Record<SaazPose, { readonly outlined: SaazSpriteMeta; readonly plain: SaazSpriteMeta }> = {
  'arms-crossed': {
    outlined: { src: '/saaz/poses-outlined/saaz-arms-crossed.webp', width: 344, height: 963, alt: 'saaz arms crossed' },
    plain: { src: '/saaz/poses/saaz-arms-crossed.webp', width: 328, height: 947, alt: 'saaz arms crossed' },
  },
  'cap-tip': {
    outlined: { src: '/saaz/poses-outlined/saaz-cap-tip.webp', width: 395, height: 963, alt: 'saaz cap tip' },
    plain: { src: '/saaz/poses/saaz-cap-tip.webp', width: 379, height: 947, alt: 'saaz cap tip' },
  },
  'hands-in-pockets': {
    outlined: { src: '/saaz/poses-outlined/saaz-hands-in-pockets.webp', width: 340, height: 963, alt: 'saaz hands in pockets' },
    plain: { src: '/saaz/poses/saaz-hands-in-pockets.webp', width: 324, height: 947, alt: 'saaz hands in pockets' },
  },
  'holding-blank-sign': {
    outlined: { src: '/saaz/poses-outlined/saaz-holding-blank-sign.webp', width: 384, height: 963, alt: 'saaz holding blank sign' },
    plain: { src: '/saaz/poses/saaz-holding-blank-sign.webp', width: 368, height: 947, alt: 'saaz holding blank sign' },
  },
  'on-his-phone': {
    outlined: { src: '/saaz/poses-outlined/saaz-on-his-phone.webp', width: 335, height: 963, alt: 'saaz on his phone' },
    plain: { src: '/saaz/poses/saaz-on-his-phone.webp', width: 319, height: 947, alt: 'saaz on his phone' },
  },
  'peeking': {
    outlined: { src: '/saaz/poses-outlined/saaz-peeking.webp', width: 322, height: 211, alt: 'saaz peeking' },
    plain: { src: '/saaz/poses/saaz-peeking.webp', width: 306, height: 195, alt: 'saaz peeking' },
  },
  'pointing-left': {
    outlined: { src: '/saaz/poses-outlined/saaz-pointing-left.webp', width: 529, height: 963, alt: 'saaz pointing left' },
    plain: { src: '/saaz/poses/saaz-pointing-left.webp', width: 513, height: 947, alt: 'saaz pointing left' },
  },
  'pointing-right': {
    outlined: { src: '/saaz/poses-outlined/saaz-pointing-right.webp', width: 527, height: 963, alt: 'saaz pointing right' },
    plain: { src: '/saaz/poses/saaz-pointing-right.webp', width: 511, height: 947, alt: 'saaz pointing right' },
  },
  'pointing-up': {
    outlined: { src: '/saaz/poses-outlined/saaz-pointing-up.webp', width: 387, height: 963, alt: 'saaz pointing up' },
    plain: { src: '/saaz/poses/saaz-pointing-up.webp', width: 371, height: 947, alt: 'saaz pointing up' },
  },
  'shrug': {
    outlined: { src: '/saaz/poses-outlined/saaz-shrug.webp', width: 650, height: 963, alt: 'saaz shrug' },
    plain: { src: '/saaz/poses/saaz-shrug.webp', width: 634, height: 947, alt: 'saaz shrug' },
  },
  'standing': {
    outlined: { src: '/saaz/poses-outlined/saaz-standing.webp', width: 314, height: 963, alt: 'saaz standing' },
    plain: { src: '/saaz/poses/saaz-standing.webp', width: 298, height: 947, alt: 'saaz standing' },
  },
};

export const SAAZ_EXPRESSIONS: Record<SaazExpression, { readonly outlined: SaazSpriteMeta; readonly plain: SaazSpriteMeta }> = {
  'approves': {
    outlined: { src: '/saaz/expressions-outlined/saaz-approves.webp', width: 296, height: 321, alt: 'saaz approves' },
    plain: { src: '/saaz/expressions/saaz-approves.webp', width: 280, height: 313, alt: 'saaz approves' },
  },
  'deadpan': {
    outlined: { src: '/saaz/expressions-outlined/saaz-deadpan.webp', width: 296, height: 321, alt: 'saaz deadpan' },
    plain: { src: '/saaz/expressions/saaz-deadpan.webp', width: 280, height: 313, alt: 'saaz deadpan' },
  },
  'eye-roll': {
    outlined: { src: '/saaz/expressions-outlined/saaz-eye-roll.webp', width: 296, height: 321, alt: 'saaz eye roll' },
    plain: { src: '/saaz/expressions/saaz-eye-roll.webp', width: 280, height: 313, alt: 'saaz eye roll' },
  },
  'eyes-closed': {
    outlined: { src: '/saaz/expressions-outlined/saaz-eyes-closed.webp', width: 296, height: 321, alt: 'saaz eyes closed' },
    plain: { src: '/saaz/expressions/saaz-eyes-closed.webp', width: 280, height: 313, alt: 'saaz eyes closed' },
  },
  'not-buying-it': {
    outlined: { src: '/saaz/expressions-outlined/saaz-not-buying-it.webp', width: 296, height: 321, alt: 'saaz not buying it' },
    plain: { src: '/saaz/expressions/saaz-not-buying-it.webp', width: 280, height: 313, alt: 'saaz not buying it' },
  },
  'reading': {
    outlined: { src: '/saaz/expressions-outlined/saaz-reading.webp', width: 296, height: 321, alt: 'saaz reading' },
    plain: { src: '/saaz/expressions/saaz-reading.webp', width: 280, height: 313, alt: 'saaz reading' },
  },
  'really': {
    outlined: { src: '/saaz/expressions-outlined/saaz-really.webp', width: 296, height: 321, alt: 'saaz really' },
    plain: { src: '/saaz/expressions/saaz-really.webp', width: 280, height: 313, alt: 'saaz really' },
  },
  'side-eye': {
    outlined: { src: '/saaz/expressions-outlined/saaz-side-eye.webp', width: 296, height: 321, alt: 'saaz side eye' },
    plain: { src: '/saaz/expressions/saaz-side-eye.webp', width: 280, height: 313, alt: 'saaz side eye' },
  },
  'talking': {
    outlined: { src: '/saaz/expressions-outlined/saaz-talking.webp', width: 296, height: 321, alt: 'saaz talking' },
    plain: { src: '/saaz/expressions/saaz-talking.webp', width: 280, height: 313, alt: 'saaz talking' },
  },
};

export const SAAZ_ANIMATIONS: Record<SaazAnimation, SaazSpriteMeta> = {
  'approves': { src: '/saaz/animated/saaz-approves.webp', width: 312, height: 328, alt: 'saaz approves loop' },
  'blink': { src: '/saaz/animated/saaz-blink.webp', width: 312, height: 328, alt: 'saaz blink loop' },
  'side-eye': { src: '/saaz/animated/saaz-side-eye.webp', width: 312, height: 328, alt: 'saaz side eye loop' },
  'talking': { src: '/saaz/animated/saaz-talking.webp', width: 312, height: 328, alt: 'saaz talking loop' },
};
