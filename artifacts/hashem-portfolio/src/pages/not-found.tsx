import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/site/logo';
import { useMeta } from '@/components/site/use-meta';

export default function NotFound() {
  const { t } = useTranslation();
  useMeta(t('meta.notFound'), t('notFound.body'), true);
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative grid min-h-[90dvh] items-center gap-12 pb-20 pt-36 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="kicker">{t('notFound.code')}</p>
          <h1 className="display mt-5 text-[clamp(2.75rem,7vw,5.5rem)]">{t('notFound.title')}</h1>
          <p className="mt-6 max-w-[46ch] text-lg text-[var(--muted-c)]">{t('notFound.body')}</p>
          <Link to="/" className="btn-primary mt-10" data-testid="link-404-home"><ArrowLeft size={18} aria-hidden /> {t('notFound.home')}</Link>
        </div>
        <div aria-hidden className="relative md:col-span-5">
          <Logo className="w-full text-[var(--text)] opacity-[0.12]" />
          <span className="absolute start-[12.5%] top-0 block aspect-square w-[12.5%] translate-y-[-140%] bg-[var(--warm)]" />
        </div>
      </div>
    </section>
  );
}
