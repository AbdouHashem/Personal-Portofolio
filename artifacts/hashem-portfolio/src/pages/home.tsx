import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/site/hero';
import { BrandsMarquee } from '@/components/work/brands-marquee';
import { WorkSection } from '@/components/work/work-section';
import { KindWords } from '@/components/story/kind-words';
import { Teaching } from '@/components/story/teaching';
import { BuildingWithAi } from '@/components/story/building-with-ai';
import { Philosophy } from '@/components/story/philosophy';
import { useMeta } from '@/components/site/use-meta';
import { useReveal } from '@/lib/use-reveal';

export default function Home() {
  const { t } = useTranslation();
  useMeta(t('meta.home'));
  useReveal();
  return (
    <>
      <Hero />
      <BrandsMarquee />
      <WorkSection />
      <KindWords />
      <Teaching />
      <BuildingWithAi />
      <Philosophy />
    </>
  );
}
