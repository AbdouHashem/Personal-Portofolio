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
    <div className="container-site pb-[clamp(5rem,10vw,8rem)]">
      <p className="kicker">{t('story.identityKicker')}</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5" aria-label={t('story.identityKicker')}>
        {identity.tiles.map((tile, i) => {
          const Icon = icons[tile.icon];
          const accent = tile.id === 'calligrapher';
          return (
            <li key={tile.id}
              className={'bento-tile' + (tile.size === 'wide' ? ' col-span-2' : '') + (accent ? ' is-accent' : '') + (tile.placeholder ? ' is-empty' : '')}
              style={{ animationDelay: i * 60 + 'ms' }}
              data-testid={'tile-identity-' + tile.id}>
              <span className="bento-icon" aria-hidden><Icon size={20} strokeWidth={1.75} /></span>
              <span className="mt-auto block pt-10">
                <span className="block font-[family-name:var(--font-display)] text-lg font-extrabold leading-tight tracking-[-.01em]">{tile.label}</span>
                <span className={'mt-1.5 block text-sm ' + (tile.placeholder ? 'todo' : 'bento-note')}>{tile.note}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
