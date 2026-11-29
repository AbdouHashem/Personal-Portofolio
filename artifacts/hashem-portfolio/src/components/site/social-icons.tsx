import { SiBehance, SiDribbble } from 'react-icons/si';
import { Linkedin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { contact, type SocialId } from '@/data/contact';

const icons: Record<SocialId, typeof SiBehance> = { linkedin: Linkedin as unknown as typeof SiBehance, behance: SiBehance, dribbble: SiDribbble };

export function SocialIcons({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <ul className={'flex items-center gap-2.5 ' + className}>
      {contact.socials.map((s) => {
        const Icon = icons[s.id];
        return (
          <li key={s.id}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noreferrer" className="social-circle" aria-label={s.label} data-testid={'link-social-' + s.id}>
                <Icon size={17} aria-hidden />
              </a>
            ) : (
              <span role="link" aria-disabled="true" className="social-circle" aria-label={t('hero.socialMissing', { name: s.label })} title={t('hero.socialMissing', { name: s.label })} data-testid={'link-social-' + s.id}>
                <Icon size={17} aria-hidden />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
