import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Atom, Code2, HandHeart, GraduationCap, PenTool, Presentation, Compass, Plus, Pause, Play, type LucideIcon } from 'lucide-react';
import { identity, type IdentityIcon } from '@/data/identity';

const icons: Record<IdentityIcon, LucideIcon> = {
  science: Atom, code: Code2, volunteer: HandHeart, teacher: GraduationCap,
  calligraphy: PenTool, trainer: Presentation, values: Compass, hobbies: Plus,
};

export function IdentityBento() {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);
  const tiles = (duplicate = false) => identity.tiles.map((tile) => {
    const Icon = icons[tile.icon];
    return (
      <li key={tile.id}
        className={'bento-tile' + (tile.placeholder ? ' is-empty' : '')}
        data-testid={duplicate ? undefined : 'tile-identity-' + tile.id}>
        <span className="bento-icon" aria-hidden><Icon size={20} strokeWidth={1.75} /></span>
        <span className="block min-w-0">
          <span className="block text-base font-semibold leading-snug">{tile.label}</span>
          <span className={'mt-2 block text-sm leading-relaxed ' + (tile.placeholder ? 'todo' : 'bento-note')}>{tile.note}</span>
        </span>
      </li>
    );
  });
  return (
    <div id="identity" className="container-site pb-[clamp(5rem,10vw,8rem)]" data-marquee-paused={paused}>
      <div className="mb-6 flex items-center justify-between gap-6">
        <h3 className="display whitespace-pre-line text-[clamp(1.25rem,4.2vw,3rem)]">{t('story.identityKicker')}</h3>
        <button type="button" className="lb-btn motion-reduce:hidden" onClick={() => setPaused(!paused)}
          aria-label={t(paused ? 'story.identityResume' : 'story.identityPause')} aria-pressed={paused}>
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      </div>
      <div className="marquee-region full-bleed" tabIndex={0} role="group" aria-label={t('story.identityKicker')}>
        <div className="marquee">
          <div className="marquee-track">
            <ul className="marquee-group" aria-label={t('story.identityKicker')}>{tiles()}</ul>
            <ul className="marquee-group marquee-dupe" aria-hidden>{tiles(true)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
