import { RasdHomeComparison } from './rasd-home-comparison';
import { RasdGuide } from './rasd-guide';
import { useTranslation } from 'react-i18next';
import { Maximize2, PlayCircle, Paperclip } from 'lucide-react';
import type { Block, ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';
import { TreeDiagram } from './tree-diagram';
import { CompareSlider } from './compare-slider';
import { Decisions } from './decisions';
import { ImageTabs } from './image-tabs';
import { SurveyCards } from './survey-cards';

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
      {image.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={image.caption} /></figcaption>}
    </figure>
  );
}

/** Exhaustive renderer: adding a Block variant without a case here is a type error. */
export function BlockView({ block, open }: { block: Block; open: OpenImage }) {
  const { t } = useTranslation();
  switch (block.type) {
    case 'heading':
      return <h3 className="display fs-block mt-4"><AddText text={block.text} /></h3>;
    case 'paragraph':
      return <p className="max-w-[62ch] text-lg text-[var(--soft)]"><AddText text={block.text} /></p>;
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      const two = block.columns === 2;
      return (
        <div>
          {block.label && <p className="kicker mb-4"><AddText text={block.label} /></p>}
          <Tag className={'grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--line)] ' + (two ? 'sm:grid-cols-2' : 'max-w-[64ch]')}>
            {block.items.map((it, i) => (
              <li key={i} className={'flex gap-5 px-5 py-4 ' + (two ? 'bg-[var(--bg)] md:px-6' : 'bg-[var(--card-c)]')}>
                {!two && (
                  <span className="mt-[.55em] shrink-0 text-sm font-semibold tabular-nums text-[var(--accent-c)]" aria-hidden>
                    {block.ordered ? String(i + 1).padStart(2, '0') : <span className="block size-1.5 translate-y-1 bg-[var(--accent-c)]" />}
                  </span>
                )}
                <span><AddText text={it} /></span>
              </li>
            ))}
          </Tag>
        </div>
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
      if (block.showcase === 'rasd') return <RasdGuide onOpen={() => open(block.image)} />;
      return <Figure image={block.image} open={open} tone={block.tone} ratio="max-h-[70vh]" />;
    case 'decisions':
      return <Decisions items={block.items} open={open} />;
    case 'rasdHomeComparison':
      return <RasdHomeComparison />;
    case 'compare':
      return <CompareSlider before={block.before} after={block.after} beforeLabel={block.beforeLabel} afterLabel={block.afterLabel} caption={block.caption} tone={block.tone} notes={block.notes} />;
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
    case 'imageTabs':
      return <ImageTabs label={block.label} items={block.items} tone={block.tone} open={open} />;
    case 'fullBleed':
      return (
        <div className="full-bleed">
          <Figure image={block.image} open={open} tone={block.tone} className="container-wide" ratio="max-h-[80vh]" />
        </div>
      );
    case 'quote':
      return (
        <figure className="border-s-2 border-[var(--accent-c)] ps-6 md:ps-10">
          <blockquote className="display fs-block font-semibold leading-tight">“<AddText text={block.text} />”</blockquote>
          <figcaption className="mt-4 text-[var(--muted-c)]">— <AddText text={block.attribution} /></figcaption>
        </figure>
      );
    case 'callout':
      return (
        <aside className={block.compact ? 'callout callout-note' : 'callout'}>
          {block.label && <p className="kicker"><AddText text={block.label} /></p>}
          {block.compact
            ? <p className="mt-2 max-w-3xl"><AddText text={block.text} /></p>
            : <p className="display mt-3 fs-block font-bold leading-snug"><AddText text={block.text} /></p>}
        </aside>
      );
    case 'personas':
      return (
        <ul className="grid min-w-0 gap-5 md:grid-cols-2">
          {block.items.map((p) => (
            <li key={p.name} className="persona-card">
              <div className="flex items-center gap-4">
                <img src={p.image.src} alt={p.image.alt} width={p.image.width ?? 360} height={p.image.height ?? 360} loading="lazy" decoding="async" className="persona-avatar" />
                <div className="min-w-0">
                  <h4 className="display fs-title cs-card-title">{p.name}</h4>
                  <p className="text-[var(--muted-c)]">{p.role}</p>
                </div>
              </div>
              <dl className="mt-5 grid content-start gap-5 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
                <div><dt className="kicker">Wants</dt><dd className="mt-1 text-[var(--soft)]">{p.wants}</dd></div>
                <div><dt className="kicker">Frustrated by</dt><dd className="mt-1 text-[var(--soft)]">{p.frustration}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      );
    case 'insights':
      return (
        <ul className="grid min-w-0 gap-5 lg:grid-cols-3">
          {block.items.map(item => (
            <li key={item.title} className="flex flex-col gap-3 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] p-6">
              <div className="flex items-center gap-2 text-[var(--accent-c)]">
                <strong className="display text-3xl">{item.count}/{block.total}</strong>
                <span className="text-sm">participants</span>
                <Paperclip aria-hidden className="ms-auto -rotate-12" />
              </div>
              <h4 className="display text-xl">{item.title}</h4>
              <p className="pb-2 text-[var(--soft)]">{item.finding}</p>
              <div className="mt-auto lg:min-h-[6.5rem] border-t border-[var(--line)] pt-4">
                <p className="kicker mb-2">Design direction</p>
                <p>{item.direction}</p>
              </div>
            </li>
          ))}
        </ul>
      );
    case 'researchPlan':
      return (
        <dl className="divide-y divide-[var(--line)] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] px-5 md:px-8">
          {block.rows.map(({ label, text }) => (
            <div key={label} className="grid items-baseline gap-2 py-5 md:grid-cols-[minmax(0,1fr)_3fr] md:gap-8">
              <dt className="display font-bold text-[var(--accent-c)]">{label}</dt>
              <dd className="max-w-[68ch] text-[var(--soft)]">{text}</dd>
            </div>
          ))}
        </dl>
      );
    case 'survey':
      return <SurveyCards title={block.title} total={block.total} items={block.items} caption={block.caption} />;
    case 'numbers':
      return (
        <dl className={'grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--line)] ' + (block.items.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : block.items.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3')}>
          {block.items.map((n, i) => (
            <div key={i} className="flex flex-col-reverse justify-end bg-[var(--bg)] p-6 md:p-8">
              {n.text && <dd className="mt-1 text-sm text-[var(--muted-c)]"><AddText text={n.text} /></dd>}
              <dt className="mt-2 font-medium"><AddText text={n.label} /></dt>
              <dd className="display fs-number tabular-nums" data-testid={'text-number-' + i}><AddText text={n.value} /></dd>
            </div>
          ))}
        </dl>
      );
    case 'cards': {
      const Tag = block.ordered ? 'ol' : 'ul';
      if (block.plain) {
        return (
          <Tag className={'grid min-w-0 gap-x-12 gap-y-10 ' + (block.contained ? 'rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] p-6 md:p-8 ' : '') + (block.columns === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : block.columns === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : block.columns === 2 ? 'md:grid-cols-2' : '')}>
            {block.items.map((item, i) => (
              <li key={item.title} className="min-w-0">
                {block.ordered && <span className="kicker tabular-nums block mb-2">{String(i + 1).padStart(2, '0')}</span>}
                <h3 className="font-medium"><AddText text={item.title} /></h3>
                <p className="mt-2 text-[var(--soft)]"><AddText text={item.text} /></p>
              </li>
            ))}
          </Tag>
        );
      }
      return (
        <Tag className={'grid min-w-0 gap-5 ' + (block.columns === 2 ? 'md:grid-cols-2' : block.columns === 3 ? 'md:grid-cols-3' : block.columns === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : '')}>
          {block.items.map((item, i) => (
            <li key={item.title} className={'grid min-w-0 gap-6 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] p-6 md:p-8 ' +
              ((item.image || item.tree || item.logos) && block.columns !== 2 ? 'md:grid-cols-2 md:items-start' : '') + (item.image && block.columns === 2 ? 'grid-rows-[1fr_auto]' : '')}>
              <div className="flex gap-5">
                {block.ordered && <span className="pt-1 text-sm font-semibold tabular-nums text-[var(--accent-c)]" aria-hidden>{String(i + 1).padStart(2, '0')}</span>}
                <div className="min-w-0">
                  <h3 className={'display cs-card-title ' + (block.columns === 4 || block.columns === 3 ? 'text-xl' : 'fs-title')}><AddText text={item.title} /></h3>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-[var(--soft)]"><AddText text={item.text} /></p>
                  {item.stats && (
                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-4">
                      {item.stats.map((stat) => (
                        <div key={stat.label} className="flex min-w-0 flex-col-reverse">
                          <dt className="mt-1 text-sm text-[var(--muted-c)]"><AddText text={stat.label} /></dt>
                          <dd className="display fs-subsection leading-none tabular-nums"><AddText text={stat.value} /></dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
              {item.logos && (
                <ul className="logo-grid md:justify-self-end" aria-label={t('case.competitors')}>
                  {item.logos.map((logo) => (
                    <li key={logo.name} className="logo-tile">
                      <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
                    </li>
                  ))}
                </ul>
              )}
              {item.image && <Figure image={item.image} open={open} tone={block.columns === 2 ? 'clear' : 'paper'} className={block.columns === 2 ? 'md:max-w-[72%] justify-self-end' : ''} />}
              {item.tree && <TreeDiagram tree={item.tree} />}
            </li>
          ))}
        </Tag>
      );
    }
    case 'tree':
      return <TreeDiagram tree={block} />;
    case 'table':
      return (
        <div role="region" aria-label={block.caption} tabIndex={0} className="min-w-0 overflow-x-auto rounded-[var(--radius)] border border-[var(--line)]">
          <table className="w-full min-w-[54rem] table-fixed text-start text-sm leading-relaxed">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-[var(--surface)]">
              <tr>{block.columns.map((column) => <th key={column} scope="col" className="p-5 text-start font-semibold">{column}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  {row.map((cell, j) => j === 0
                    ? <th key={j} scope="row" className="p-5 text-start align-top font-medium"><AddText text={cell} /></th>
                    : <td key={j} className="p-5 align-top text-[var(--soft)]"><AddText text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
          {block.caption && <figcaption className="mt-4 text-center text-sm text-[var(--muted-c)]"><AddText text={block.caption} /></figcaption>}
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
          {block.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={block.caption} /></figcaption>}
        </figure>
      );
    case 'clip':
      return (
        <figure>
          <video src={block.src} poster={block.poster} width={block.width} height={block.height} aria-label={block.title} controls muted playsInline preload="none"
            className="block h-auto w-full rounded-[var(--radius)] border border-[var(--line)]" />
          {block.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={block.caption} /></figcaption>}
        </figure>
      );
    default:
      return assertNever(block);
  }
}
