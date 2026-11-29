import { useTranslation } from 'react-i18next';
import { Maximize2, PlayCircle } from 'lucide-react';
import type { Block, ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

export type OpenImage = (img: ProjectImage) => void;

function assertNever(x: never): never {
  throw new Error('Unhandled block: ' + JSON.stringify(x));
}

function Figure({ image, open, tone = 'paper', className = '', ratio }: { image: ProjectImage; open: OpenImage; tone?: Tone; className?: string; ratio?: string }) {
  const { t } = useTranslation();
  return (
    <figure className={className}>
      <button type="button" onClick={() => open(image)} className={'figure-btn tone-' + tone} aria-label={t('lightbox.open', { alt: image.alt })}
        data-testid={'button-image-' + image.src.split('/').pop()}>
        <img src={image.src} alt={image.alt} width={image.width ?? 1600} height={image.height ?? 900}
          loading="lazy" decoding="async"
          style={ratio ? undefined : { aspectRatio: `${image.width ?? 1600} / ${image.height ?? 900}` }}
          className={'block w-full object-contain ' + (ratio ?? '')} />
        <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
      </button>
      {image.caption && <figcaption className="mt-3 text-sm text-[var(--muted-c)]"><AddText text={image.caption} /></figcaption>}
    </figure>
  );
}

/** Exhaustive renderer: adding a Block variant without a case here is a type error. */
export function BlockView({ block, open }: { block: Block; open: OpenImage }) {
  const { t } = useTranslation();
  switch (block.type) {
    case 'heading':
      return <h3 className="display mt-4 text-[clamp(1.5rem,2.6vw,2rem)]"><AddText text={block.text} /></h3>;
    case 'paragraph':
      return <p className="max-w-[62ch] text-lg text-[var(--soft)]"><AddText text={block.text} /></p>;
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag className="grid max-w-[64ch] gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--line)]">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-5 bg-[var(--card-c)] px-5 py-4">
              <span className="mt-[.55em] shrink-0 text-sm font-semibold tabular-nums text-[var(--accent-c)]" aria-hidden>
                {block.ordered ? String(i + 1).padStart(2, '0') : <span className="block size-1.5 translate-y-1 bg-[var(--accent-c)]" />}
              </span>
              <span><AddText text={it} /></span>
            </li>
          ))}
        </Tag>
      );
    }
    case 'chips':
      return (
        <div>
          {block.label && <p className="mb-3 text-sm text-[var(--muted-c)]"><AddText text={block.label} /></p>}
          <ul className="flex flex-wrap gap-2">{block.items.map((c) => <li key={c} className="chip"><AddText text={c} /></li>)}</ul>
        </div>
      );
    case 'image':
      return <Figure image={block.image} open={open} tone={block.tone} ratio="max-h-[70vh]" />;
    case 'twoUp':
      return (
        <div className="grid gap-5 md:grid-cols-2">
          {block.images.map((im, i) => <Figure key={i} image={im} open={open} tone={block.tone} ratio="aspect-[4/3]" />)}
        </div>
      );
    case 'gallery':
      return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {block.images.map((im, i) => <Figure key={i} image={im} open={open} tone={block.tone} ratio="aspect-square" className={i === 0 ? 'col-span-2 md:col-span-1' : ''} />)}
        </div>
      );
    case 'fullBleed':
      return (
        <div className="full-bleed">
          <Figure image={block.image} open={open} tone={block.tone} className="container-wide" ratio="max-h-[80vh]" />
        </div>
      );
    case 'quote':
      return (
        <figure className="border-s-2 border-[var(--accent-c)] ps-6 md:ps-10">
          <blockquote className="display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight">“<AddText text={block.text} />”</blockquote>
          <figcaption className="mt-4 text-[var(--muted-c)]">— <AddText text={block.attribution} /></figcaption>
        </figure>
      );
    case 'callout':
      return (
        <aside className="callout">
          <span className="pixel-divider" aria-hidden><span /><span /><span /></span>
          {block.label && <p className="kicker mt-4"><AddText text={block.label} /></p>}
          <p className="display mt-3 text-[clamp(1.35rem,2.6vw,2rem)] font-bold leading-snug"><AddText text={block.text} /></p>
        </aside>
      );
    case 'numbers':
      return (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
          {block.items.map((n, i) => (
            <div key={i} className="flex flex-col-reverse bg-[var(--bg)] p-6 md:p-8">
              <dt className="mt-2 text-[var(--muted-c)]"><AddText text={n.label} /></dt>
              <dd className="display text-[clamp(2.5rem,6vw,4.5rem)] tabular-nums" data-testid={'text-number-' + i}><AddText text={n.value} /></dd>
            </div>
          ))}
        </dl>
      );
    case 'path':
      return (
        <figure>
          <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
            {block.items.map((s, i) => (
              <li key={i} className="flex items-center md:flex-1">
                <span className={'path-step ' + (s.optional ? 'is-optional' : '')}>
                  <span className="text-xs tabular-nums opacity-70">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-semibold"><AddText text={s.label} /></span>
                  {s.optional && <span className="text-xs">{t('case.optional')}</span>}
                </span>
                {i < block.items.length - 1 && <span className="path-link" aria-hidden />}
              </li>
            ))}
          </ol>
          {block.caption && <figcaption className="mt-4 text-sm text-[var(--muted-c)]"><AddText text={block.caption} /></figcaption>}
        </figure>
      );
    case 'video':
      return (
        <figure>
          {block.embedUrl ? (
            <div className="aspect-video overflow-hidden rounded-[var(--radius)] border border-[var(--line)]">
              <iframe src={block.embedUrl} title={block.title} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen className="size-full" />
            </div>
          ) : (
            <div className="video-empty" role="img" aria-label={t('case.videoMissing', { title: block.title })} data-testid="status-video-missing">
              <PlayCircle size={44} strokeWidth={1.4} aria-hidden />
              <p className="font-semibold">{block.title}</p>
              <p className="todo text-sm">{t('case.videoAdd')}</p>
            </div>
          )}
          {block.caption && <figcaption className="mt-3 text-sm text-[var(--muted-c)]"><AddText text={block.caption} /></figcaption>}
        </figure>
      );
    default:
      return assertNever(block);
  }
}
