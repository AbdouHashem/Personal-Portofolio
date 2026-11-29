import { useTranslation } from 'react-i18next';
import { Atom, Code2, HandHeart, GraduationCap, PenTool, Presentation, Compass, Plus, type LucideIcon } from 'lucide-react';
import { identity, type IdentityIcon } from '@/data/identity';

const icons: Record<IdentityIcon, LucideIcon> = {
  science: Atom, code: Code2, volunteer: HandHeart, teacher: GraduationCap,
  calligraphy: PenTool, trainer: Presentation, values: Compass, hobbies: Plus,
};

export function IdentityBento() {
  const { t } = useTranslation();
  return (
    <div id="identity" className="container-site pb-[clamp(5rem,10vw,8rem)]">
      <p className="kicker">{t('story.identityKicker')}</p>
      <ul className="identity-strip mt-4" tabIndex={0} aria-label={t('story.identityKicker')}>
        {identity.tiles.map((tile) => {
          const Icon = icons[tile.icon];
          return (
            <li key={tile.id}
              className={'bento-tile' + (tile.placeholder ? ' is-empty' : '')}
              data-testid={'tile-identity-' + tile.id}>
              <span className="bento-icon" aria-hidden><Icon size={16} strokeWidth={1.75} /></span>
              <span className="block min-w-0">
                <span className="block text-sm font-semibold leading-snug">{tile.label}</span>
                <span className={'mt-1 block text-xs leading-relaxed ' + (tile.placeholder ? 'todo' : 'bento-note')}>{tile.note}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
