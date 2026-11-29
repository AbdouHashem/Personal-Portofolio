import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { WorkSection } from '@/components/work/work-section';
import { useMeta } from '@/components/site/use-meta';

export default function ProjectsPage() {
  const { t } = useTranslation();
  useMeta(t('work.pageTitle'), t('work.intro'));

  return (
    <div className="pt-32">
      <div className="container-site pb-8">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-[var(--muted-c)] hover:text-[var(--text)]">
          <ArrowLeft size={16} aria-hidden /> {t('case.backHome')}
        </Link>
      </div>
      <WorkSection />
    </div>
  );
}
