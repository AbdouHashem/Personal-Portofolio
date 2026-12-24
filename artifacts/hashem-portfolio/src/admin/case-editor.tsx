import { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import type { Block, BlockType, Project, ProjectSection } from '@/data/project-types';
import { slugify } from './api';
import { Check, Form, ImageField, moved, replaced, RowTools, Select, Strings, TextField, without } from './fields';
import { blockSpecs, codeNote, newSection } from './schema';

const addable = (Object.keys(blockSpecs) as BlockType[]).filter((t) => blockSpecs[t].make);

export function CaseEditor({ project: p, onChange, isNew, taken }: { project: Project; onChange: (p: Project) => void; isNew: boolean; taken: string[] }) {
  const set = (patch: Partial<Project>) => onChange({ ...p, ...patch });
  const page = p.caseStudy;
  const setTitle = (title: string) => set({ title, ...(isNew && p.slug === caseSlug(p.title, taken) ? { slug: caseSlug(title, taken) } : {}) });
  const setMeta = (key: 'company' | 'team', value: string) => {
    const { [key]: _, ...rest } = p.meta;
    set({ meta: value ? { ...rest, [key]: value } : rest });
  };
  return (
    <div className="adm-stack">
      <Panel title="Status">
        <Check label="Published" hint={p.draft ? 'This case is a draft. Visitors cannot see it.' : 'Visitors can see this case.'} checked={!p.draft}
          onChange={(on) => { const { draft: _, ...rest } = p; onChange(on ? rest : { ...rest, draft: true }); }} />
      </Panel>

      <Panel title="Card" about="How the case looks on the home page and in All projects.">
        <TextField label="Card title" value={p.title} onChange={setTitle} hint="Project: idea" />
        <TextField label="Short description" long value={p.description} onChange={(description) => set({ description })} />
        <Strings label="Tags" value={p.categories} onChange={(categories) => set({ categories })} />
        <ImageField label="Cover" value={p.cover} onChange={(cover) => set({ cover })} />
      </Panel>

      <Panel title="Page header">
        {page && <>
          <TextField label="Page title" value={page.title} onChange={(title) => set({ caseStudy: { ...page, title } })} />
          <TextField label="Page subtitle" long value={page.subtitle} onChange={(subtitle) => set({ caseStudy: { ...page, subtitle } })} />
        </>}
        <TextField label="Summary" long value={p.summary} onChange={(summary) => set({ summary })} hint="Shown in Google results and when the link is shared." />
        <TextField label="Page link" value={p.slug} disabled={!isNew} onChange={(slug) => set({ slug })}
          hint={isNew ? `abdulrahman-hashem-portfolio.vercel.app/work/${p.slug}` : 'Fixed, so links you already shared keep working.'} />
        <div className="adm-cols">
          <TextField label="Company" optional value={p.meta.company ?? ''} onChange={(v) => setMeta('company', v)} />
          <TextField label="Role" value={p.meta.role} onChange={(role) => set({ meta: { ...p.meta, role } })} />
          <TextField label="Timeline" value={p.meta.timeline} onChange={(timeline) => set({ meta: { ...p.meta, timeline } })} />
          <TextField label="Team" optional value={p.meta.team ?? ''} onChange={(v) => setMeta('team', v)} />
          <TextField label="Domain" value={p.meta.domain} onChange={(domain) => set({ meta: { ...p.meta, domain } })} />
        </div>
        <Form fields={[{ key: 'quickLook', label: 'Image strip under the header', kind: 'group', optional: true, fields: [{ key: 'images', label: 'Images', kind: 'images' }] }]}
          data={p as unknown as Record<string, unknown>} onChange={(x) => onChange(x as unknown as Project)} />
      </Panel>

      <h2 className="adm-h2">Sections</h2>
      {p.sections.map((s, i) => (
        <SectionEditor key={s.id} section={s} index={i} count={p.sections.length}
          onChange={(x) => set({ sections: replaced(p.sections, i, x) })}
          move={(to) => set({ sections: moved(p.sections, i, to) })}
          remove={() => { if (s.blocks.length === 0 || window.confirm(`Remove the section "${s.label || i + 1}" and everything in it?`)) set({ sections: without(p.sections, i) }); }} />
      ))}
      <button type="button" className="adm-add" onClick={() => {
        let n = p.sections.length + 1;
        while (p.sections.some((s) => s.id === 'section-' + n)) n += 1;
        set({ sections: [...p.sections, newSection('section-' + n)] });
      }}><Plus size={16} aria-hidden /> Add section</button>
    </div>
  );
}

export function caseSlug(title: string, taken: string[]) {
  const base = slugify(title) || 'new-case';
  let slug = base;
  for (let n = 2; taken.includes(slug); n += 1) slug = `${base}-${n}`;
  return slug;
}

function Panel({ title, about, children }: { title: string; about?: string; children: React.ReactNode }) {
  return <section className="adm-panel"><h2 className="adm-h2">{title}</h2>{about && <p className="adm-hint">{about}</p>}{children}</section>;
}

function SectionEditor({ section: s, index, count, onChange, move, remove }: { section: ProjectSection; index: number; count: number; onChange: (s: ProjectSection) => void; move: (to: number) => void; remove: () => void }) {
  const [open, setOpen] = useState(!s.question);
  const name = s.label || `Section ${index + 1}`;
  const add = (type: BlockType) => onChange({ ...s, blocks: [...s.blocks, blockSpecs[type].make!()] });
  return (
    <section className="adm-panel" aria-label={name}>
      <div className="adm-item-head">
        <button type="button" className="adm-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronDown size={18} aria-hidden className={open ? '' : '-rotate-90'} />
          <span className="tabular-nums text-[var(--accent-c)]">{String(index + 1).padStart(2, '0')}</span> {name}
        </button>
        <RowTools name={name} index={index} count={count} move={move} remove={remove} />
      </div>
      {open && <>
        <TextField label="Short name" value={s.label} onChange={(label) => onChange({ ...s, label })} hint="Context, My role, Solution, Impact…" />
        <TextField label="Heading" value={s.question} onChange={(question) => onChange({ ...s, question })} />
        <TextField label="Intro" long value={s.intro} onChange={(intro) => onChange({ ...s, intro })} />
        <Check label="Compact section" hint="Smaller heading and spacing. Used for My role." checked={!!s.compact} onChange={(on) => { const { compact: _, ...rest } = s; onChange(on ? { ...rest, compact: true } : rest); }} />
        {s.blocks.map((b, i) => (
          <BlockEditor key={i + b.type} block={b} index={i} count={s.blocks.length}
            onChange={(x) => onChange({ ...s, blocks: replaced(s.blocks, i, x) })}
            move={(to) => onChange({ ...s, blocks: moved(s.blocks, i, to) })}
            remove={() => { if (window.confirm('Remove this block?')) onChange({ ...s, blocks: without(s.blocks, i) }); }} />
        ))}
        <div className="adm-line">
          <Select label="Add a block" empty="Choose a type" value={undefined} options={addable.map((t) => [t, `${blockSpecs[t].label}: ${blockSpecs[t].about}`])} onChange={(t) => t && add(t as BlockType)} />
        </div>
      </>}
    </section>
  );
}

function BlockEditor({ block, index, count, onChange, move, remove }: { block: Block; index: number; count: number; onChange: (b: Block) => void; move: (to: number) => void; remove: () => void }) {
  const spec = blockSpecs[block.type];
  const note = codeNote(block);
  return (
    <div className="adm-block" data-testid={'block-' + block.type}>
      <div className="adm-item-head"><strong>{spec.label}</strong><RowTools name={`${spec.label} block`} index={index} count={count} move={move} remove={remove} /></div>
      {note && <p className="adm-hint">{note}</p>}
      <Form fields={spec.fields} data={block as unknown as Record<string, unknown>} onChange={(x) => onChange(x as unknown as Block)} />
    </div>
  );
}
