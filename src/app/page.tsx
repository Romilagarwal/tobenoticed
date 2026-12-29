import { HeroScene } from '@/components/sections/HeroScene';
import { ScrollPastScene } from '@/components/sections/ScrollPastScene';
import { OfferAndAuditScene } from '@/components/sections/OfferAndAuditScene';
import { SelfCheckScene } from '@/components/sections/SelfCheckScene';
import { SampleWorkScene } from '@/components/sections/SampleWorkScene';

export default function HomePage() {
  return (
    <>
      <HeroScene />
      <ScrollPastScene />
      <OfferAndAuditScene />
      <SelfCheckScene />
      <SampleWorkScene />
    </>
  );
}
