import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/site/hero';
import { About } from '@/components/site/about';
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
      <About />
    </>
  );
}
