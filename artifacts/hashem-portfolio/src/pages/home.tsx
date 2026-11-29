import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/site/hero';
import { About } from '@/components/site/about';
import { BrandsMarquee } from '@/components/work/brands-marquee';
import { WorkSection } from '@/components/work/work-section';
import { KindWords } from '@/components/story/kind-words';
import { IdentityBento } from '@/components/story/identity-bento';
import { Teaching } from '@/components/story/teaching';
import { BuildingWithAi } from '@/components/story/building-with-ai';
import { Recognition } from '@/components/story/recognition';
import { Philosophy } from '@/components/story/philosophy';
import { useMeta } from '@/components/site/use-meta';
import { useReveal } from '@/lib/use-reveal';

// Keep the identity slider available for a future revisit without rendering it.
const SHOW_IDENTITY_SLIDER = false;
// Keep the original AI section and its data for a future revisit.
const SHOW_AI_SECTION = false;

export default function Home() {
  const { t } = useTranslation();
  useMeta(t('meta.home'));
  useReveal();
  return (
    <>
      <Hero />
      <BrandsMarquee />
      <WorkSection featuredOnly />
      <About after={SHOW_IDENTITY_SLIDER ? <IdentityBento /> : undefined} />
      <KindWords />
      <Teaching />
      {SHOW_AI_SECTION && <BuildingWithAi />}
      <Recognition />
      <Philosophy />
    </>
  );
}
