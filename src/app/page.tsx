import { SAAZ_LINES } from '@/content/saaz';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeTicker } from '@/components/fx/MarqueeTicker';
import { SaazRoastSection } from '@/components/sections/SaazRoastSection';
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
    sectionId: 'roast',
    expression: 'not-buying-it',
    line: 'Tap an excuse. I have opinions.',
  },
  { sectionId: 'problem', expression: 'side-eye', line: SAAZ_LINES.problem },
  { sectionId: 'services', expression: 'reading', line: SAAZ_LINES.servicesDefault },
  {
    sectionId: 'how-it-works',
    expression: 'talking',
    line: 'Three steps. No buzzwords.',
  },
  { sectionId: 'why-us', expression: 'deadpan', line: SAAZ_LINES.bestPhoto },
  {
    sectionId: 'sample-work',
    expression: 'approves',
    line: 'Tap a reel if you want to see the tone.',
  },
  { sectionId: 'saaz-moment', expression: 'eye-roll', line: SAAZ_LINES.moment },
  { sectionId: 'check-up', expression: 'approves', line: SAAZ_LINES.bookingReady },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeTicker tone="blue" />
      <SaazRoastSection />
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
