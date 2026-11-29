import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMeta } from '@/components/site/use-meta';
import { useSectionNav } from '@/lib/use-section-nav';

export default function WorkPlaceholder() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const go = useSectionNav();
  useMeta(t('meta.work'));
  return (
    <section className="container-site flex min-h-[80dvh] flex-col justify-center pb-24 pt-36">
      <Link to="/" className="chip self-start" data-testid="link-back-home"><ArrowLeft size={16} className="arrow" aria-hidden /> {t('work.back')}</Link>
      <p className="kicker mt-16">{t('work.kicker')} · /{slug}</p>
      <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.75rem,7vw,5.5rem)]">{t('work.title')}</h1>
      <p className="mt-6 max-w-[54ch] text-lg text-[var(--muted-c)]">{t('work.body', { slug })}</p>
      <button type="button" onClick={() => go('contact')} className="btn-primary mt-10 self-start" data-testid="button-ask-project">
        {t('work.ask')} <ArrowRight size={18} className="arrow" aria-hidden />
      </button>
    </section>
  );
}
