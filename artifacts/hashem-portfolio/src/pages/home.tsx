import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/site/hero';
import { PhasePlaceholder } from '@/components/site/phase-placeholder';
import { useMeta } from '@/components/site/use-meta';

export default function Home() {
  const { t } = useTranslation();
  useMeta(t('meta.home'));
  return (
    <>
      <Hero />
      <PhasePlaceholder id="work" phase={2} index="01" />
      <PhasePlaceholder id="about" phase={3} index="02" tone="surface" />
    </>
  );
}
