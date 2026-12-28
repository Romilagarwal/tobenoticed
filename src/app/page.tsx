import { SAAZ_LINES } from '@/content/saaz';
import { HeroSection } from '@/components/sections/HeroSection';
import { SaazRoastSection } from '@/components/sections/SaazRoastSection';
import { SaazAuditGame } from '@/components/sections/SaazAuditGame';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { SampleReelsSection } from '@/components/sections/SampleReelsSection';
import { SaazMomentSection } from '@/components/sections/SaazMomentSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import {
  SaazScrollGuide,
  type ScrollGuideCue,
} from '@/components/saaz/SaazScrollGuide';

const HOME_SCROLL_CUES: readonly ScrollGuideCue[] = [
  {
    sectionId: 'hero',
    label: 'Start',
    expression: 'deadpan',
    animation: 'blink',
    line: "I'm saaz. Hit Next and I'll walk you around.",
  },
  {
    sectionId: 'roast',
    label: 'Excuse detector',
    expression: 'not-buying-it',
    animation: 'side-eye',
    line: 'Tap an excuse. I have opinions.',
  },
  {
    sectionId: 'page-check',
    label: '15-sec check',
    expression: 'reading',
    line: 'Score your page in 15 seconds.',
  },
  {
    sectionId: 'problem',
    label: 'The problem',
    expression: 'side-eye',
    animation: 'side-eye',
    line: SAAZ_LINES.problem,
  },
  {
    sectionId: 'services',
    label: 'Services',
    expression: 'reading',
    line: SAAZ_LINES.servicesDefault,
  },
  {
    sectionId: 'how-it-works',
    label: 'How it works',
    expression: 'talking',
    animation: 'talking',
    line: 'Three steps. No buzzwords.',
  },
  {
    sectionId: 'why-us',
    label: 'Why us',
    expression: 'deadpan',
    line: SAAZ_LINES.bestPhoto,
  },
  {
    sectionId: 'sample-work',
    label: 'Sample work',
    expression: 'approves',
    animation: 'approves',
    line: 'Tap a reel if you want to see the tone.',
  },
  {
    sectionId: 'saaz-moment',
    label: 'saaz says',
    expression: 'eye-roll',
    line: SAAZ_LINES.moment,
  },
  {
    sectionId: 'check-up',
    label: 'Book check-up',
    expression: 'approves',
    animation: 'approves',
    line: SAAZ_LINES.bookingReady,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SaazRoastSection />
      <SaazAuditGame />
      <ProblemSection />
      <ServicesSection />
      <HowItWorksSection />
      <WhyUsSection />
      <SampleReelsSection />
      <SaazMomentSection />
      <FinalCtaSection />
      <SaazScrollGuide cues={HOME_SCROLL_CUES} />
    </>
  );
}
