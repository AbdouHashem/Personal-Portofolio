import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/site/hero';
import { PhasePlaceholder } from '@/components/site/phase-placeholder';
import { BrandsMarquee } from '@/components/work/brands-marquee';
import { WorkSection } from '@/components/work/work-section';
import { useMeta } from '@/components/site/use-meta';

export default function Home() {
  const { t } = useTranslation();
  useMeta(t('meta.home'));
  return (
    <>
      <Hero />
      <BrandsMarquee />
      <WorkSection />
      <PhasePlaceholder id="about" phase={3} index="02" />
    </>
  );
}
