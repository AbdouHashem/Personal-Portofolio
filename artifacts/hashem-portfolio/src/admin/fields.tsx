import { createContext, useContext, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ImageUp, Plus, Trash2 } from 'lucide-react';
import type { ProjectImage } from '@/data/project-types';
import { ApiError, uploadImage } from './api';
import type { Field } from './schema';

type Obj = Record<string, unknown>;
type Set<T> = (value: T) => void;

export const ImageContext = createContext<{
  folder: string;
  url: (ref: string) => string | undefined;
  uploaded: (path: string, sha: string) => void;
}>({ folder: 'case', url: () => undefined, uploaded: () => {} });

export function IconButton({ label, onClick, disabled, danger, children }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean; children: ReactNode }) {
  return <button type="button" className={'adm-icon' + (danger ? ' is-danger' : '')} aria-label={label} title={label} onClick={onClick} disabled={disabled}>{children}</button>;
}

/** Move up, move down, remove. */
export function RowTools({ name, index, count, min = 0, move, remove }: { name: string; index: number; count: number; min?: number; move: (to: number) => void; remove: () => void }) {
  return (
    <span className="adm-tools">
      <IconButton label={`Move ${name} up`} disabled={index === 0} onClick={() => move(index - 1)}><ArrowUp size={16} /></IconButton>
      <IconButton label={`Move ${name} down`} disabled={index === count - 1} onClick={() => move(index + 1)}><ArrowDown size={16} /></IconButton>
      <IconButton label={`Remove ${name}`} danger disabled={count <= min} onClick={remove}><Trash2 size={16} /></IconButton>
    </span>
  );
}

export function moved<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}
export const replaced = <T,>(list: T[], i: number, value: T) => list.map((v, n) => (n === i ? value : v));
export const without = <T,>(list: T[], i: number) => list.filter((_, n) => n !== i);

export function TextField({ label, value, onChange, long, hint, optional, disabled, type = 'text' }: {
  label: string; value: string; onChange: Set<string>; long?: boolean; hint?: string; optional?: boolean; disabled?: boolean; type?: string;
}) {
  const id = useId();
  const props = { id, value, disabled, dir: 'auto' as const, 'aria-describedby': hint ? id + 'h' : undefined, className: 'adm-input' };
  return (
    <div className="adm-field">
      <label htmlFor={id}>{label}{optional && <span className="adm-optional"> Optional</span>}</label>
      {long
        ? <textarea {...props} rows={Math.min(8, Math.max(2, Math.ceil(value.length / 80)))} onChange={(e) => onChange(e.target.value)} />
        : <input {...props} type={type} onChange={(e) => onChange(e.target.value)} />}
      {hint && <p id={id + 'h'} className="adm-hint">{hint}</p>}
    </div>
  );
}

export function Check({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: Set<boolean>; hint?: string }) {
  return (
    <label className="adm-check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}{hint && <span className="adm-hint block">{hint}</span>}</span>
    </label>
  );
}

export function Select({ label, value, options, onChange, optional, empty = 'Default' }: { empty?: string; label: string; value: string | number | undefined; options: [string | number, string][]; onChange: Set<string | number | undefined>; optional?: boolean }) {
  const id = useId();
  return (
    <div className="adm-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="adm-input" value={value ?? ''} onChange={(e) => onChange(options.find(([v]) => String(v) === e.target.value)?.[0])}>
        {(optional || value === undefined) && <option value="">{empty}</option>}
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}

export function Strings({ label, value, onChange, optional }: { label: string; value: string[]; onChange: Set<string[]>; optional?: boolean }) {
  return (
    <fieldset className="adm-group">
      <legend>{label}{optional && <span className="adm-optional"> Optional</span>}</legend>
      {value.map((text, i) => (
        <div key={i} className="adm-line">
          <input className="adm-input" dir="auto" aria-label={`${label} ${i + 1}`} value={text} onChange={(e) => onChange(replaced(value, i, e.target.value))} />
          <RowTools name={`${label} ${i + 1}`} index={i} count={value.length} move={(to) => onChange(moved(value, i, to))} remove={() => onChange(without(value, i))} />
        </div>
      ))}
      <button type="button" className="adm-add" onClick={() => onChange([...value, ''])}><Plus size={16} aria-hidden /> Add</button>
    </fieldset>
  );
}

export function ImageField<T extends ProjectImage>({ label, value, onChange, caption, hint, onRemove }: { label: string; value: T; onChange: Set<T>; caption?: boolean; hint?: string; onRemove?: () => void }) {
  const { folder, url, uploaded } = useContext(ImageContext);
  const input = useRef<HTMLInputElement>(null);
  // The upload finishes later: apply it to the newest text, not the text from when it started.
  const latest = useRef({ value, onChange });
  latest.current = { value, onChange };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const { path, sha, width, height } = await uploadImage(file, folder);
      uploaded(path, sha);
      latest.current.onChange({ ...latest.current.value, src: 'asset:' + path, width, height });
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'The image could not be uploaded. Try again.');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  };
  const src = value.src ? url(value.src) : undefined;
  return (
    <fieldset className="adm-group">
      <legend>{label}</legend>
      <div className="adm-image">
        <div className="adm-thumb">{src ? <img src={src} alt="" loading="lazy" /> : <span>No image yet</span>}</div>
        <div className="adm-image-actions">
          <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" tabIndex={-1} aria-label={`${label} file`} onChange={(e) => void pick(e.target.files?.[0])} />
          <button type="button" className="chip" disabled={busy} onClick={() => input.current?.click()}><ImageUp size={16} aria-hidden /> {busy ? 'Uploading…' : value.src ? 'Replace' : 'Upload'}</button>
          {onRemove && <button type="button" className="adm-add is-danger" onClick={onRemove}>Remove image</button>}
          <p className="adm-hint">{hint ?? 'PNG, JPG, WebP or GIF. Large images are resized for you.'}</p>
          {error && <p className="adm-error" role="alert">{error}</p>}
        </div>
      </div>
      <TextField label="What the image shows" value={value.alt ?? ''} onChange={(alt) => onChange({ ...value, alt })} hint="For screen readers and search engines." />
      {caption && <TextField label="Caption" optional value={value.caption ?? ''} onChange={(text) => { const { caption: _, ...rest } = value; onChange((text ? { ...rest, caption: text } : rest) as T); }} />}
    </fieldset>
  );
}

function TableField({ data, onChange }: { data: Obj; onChange: Set<Obj> }) {
  const columns = data.columns as string[];
  const rows = data.rows as string[][];
  return (
    <fieldset className="adm-group">
      <legend>Table</legend>
      <div className="adm-table">
        <table>
          <thead><tr>
            {columns.map((c, i) => (
              <th key={i}>
                <input className="adm-input" aria-label={`Column ${i + 1} name`} value={c} onChange={(e) => onChange({ ...data, columns: replaced(columns, i, e.target.value) })} />
                <IconButton label={`Remove column ${i + 1}`} danger disabled={columns.length < 2} onClick={() => onChange({ ...data, columns: without(columns, i), rows: rows.map((r) => without(r, i)) })}><Trash2 size={16} /></IconButton>
              </th>
            ))}<th />
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => <td key={j}><textarea className="adm-input" rows={3} dir="auto" aria-label={`Row ${i + 1}, column ${j + 1}`} value={cell} onChange={(e) => onChange({ ...data, rows: replaced(rows, i, replaced(r, j, e.target.value)) })} /></td>)}
                <td><RowTools name={`row ${i + 1}`} index={i} count={rows.length} move={(to) => onChange({ ...data, rows: moved(rows, i, to) })} remove={() => onChange({ ...data, rows: without(rows, i) })} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="adm-row">
        <button type="button" className="adm-add" onClick={() => onChange({ ...data, rows: [...rows, columns.map(() => '')] })}><Plus size={16} aria-hidden /> Add row</button>
        <button type="button" className="adm-add" onClick={() => onChange({ ...data, columns: [...columns, ''], rows: rows.map((r) => [...r, '']) })}><Plus size={16} aria-hidden /> Add column</button>
      </div>
    </fieldset>
  );
}

/** An empty value for a new list item or group. */
function blank(fields: Field[]): Obj {
  const out: Obj = {};
  for (const f of fields) {
    if (f.optional) continue;
    out[f.key] = f.kind === 'image' ? { src: '', alt: '' } : f.kind === 'number' ? 0 : f.kind === 'bool' ? false
      : f.kind === 'list' ? [blank(f.fields)] : f.kind === 'strings' ? [''] : f.kind === 'images' ? [] : f.kind === 'group' ? blank(f.fields)
      : f.kind === 'select' ? f.options[0][0] : '';
  }
  return out;
}

/** Edits any object from its field list. Keys that are not listed are kept untouched. */
export function Form({ fields, data, onChange }: { fields: Field[]; data: Obj; onChange: Set<Obj> }) {
  const set = (key: string, value: unknown) => {
    if (value === undefined) { const { [key]: _, ...rest } = data; onChange(rest); } else onChange({ ...data, [key]: value });
  };
  return <>{fields.map((f) => <One key={f.key} field={f} data={data} set={set} onChange={onChange} />)}</>;
}

function One({ field: f, data, set, onChange }: { field: Field; data: Obj; set: (key: string, v: unknown) => void; onChange: Set<Obj> }) {
  const v = data[f.key];
  switch (f.kind) {
    case 'text': case 'long':
      return <TextField label={f.label} hint={f.hint} optional={f.optional} long={f.kind === 'long'} value={(v as string) ?? ''} onChange={(t) => set(f.key, t === '' && f.optional ? undefined : t)} />;
    case 'number':
      return <TextField label={f.label} hint={f.hint} type="number" value={v === undefined || v === null ? '' : String(v)} onChange={(t) => set(f.key, t === '' ? null : Number(t))} />;
    case 'bool':
      return <Check label={f.label} hint={f.hint} checked={v === true} onChange={(on) => set(f.key, on ? true : f.optional ? undefined : false)} />;
    case 'select':
      return <Select label={f.label} value={v as string} options={f.options} optional={f.optional} onChange={(x) => set(f.key, x)} />;
    case 'strings':
      return <Strings label={f.label} optional={f.optional} value={(v as string[]) ?? []} onChange={(x) => set(f.key, x.length || !f.optional ? x : undefined)} />;
    case 'table':
      return <TableField data={data} onChange={onChange} />;
    case 'image':
      if (!v) return <button type="button" className="adm-add" onClick={() => set(f.key, { src: '', alt: '' })}><Plus size={16} aria-hidden /> Add {f.label.toLowerCase()}</button>;
      return <ImageField label={f.label} hint={f.hint} caption={f.caption} value={v as ProjectImage} onChange={(x) => set(f.key, x)} onRemove={f.optional ? () => set(f.key, undefined) : undefined} />;
    case 'images': {
      const list = (v as ProjectImage[]) ?? [];
      return (
        <div className="adm-stack">
          {list.map((im, i) => (
            <div key={i} className="adm-item">
              <div className="adm-item-head"><span>Image {i + 1}</span><RowTools name={`image ${i + 1}`} index={i} count={list.length} min={f.min ?? 1} move={(to) => set(f.key, moved(list, i, to))} remove={() => set(f.key, without(list, i))} /></div>
              <ImageField label={`Image ${i + 1}`} caption value={im} onChange={(x) => set(f.key, replaced(list, i, x))} />
            </div>
          ))}
          {list.length < (f.max ?? 99) && <button type="button" className="adm-add" onClick={() => set(f.key, [...list, { src: '', alt: '' }])}><Plus size={16} aria-hidden /> Add image</button>}
        </div>
      );
    }
    case 'group':
      if (!v) return <button type="button" className="adm-add" onClick={() => set(f.key, blank(f.fields))}><Plus size={16} aria-hidden /> Add {f.label.toLowerCase()}</button>;
      return (
        <fieldset className="adm-group">
          <legend>{f.label}</legend>
          <Form fields={f.fields} data={v as Obj} onChange={(x) => set(f.key, x)} />
          {f.optional && <button type="button" className="adm-add is-danger" onClick={() => set(f.key, undefined)}>Remove {f.label.toLowerCase()}</button>}
        </fieldset>
      );
    case 'list': {
      const list = (v as Obj[]) ?? [];
      const put = (x: Obj[]) => set(f.key, x.length || !f.optional ? x : undefined);
      const name = f.item.toLowerCase();
      return (
        <div className="adm-stack">
          {list.map((item, i) => (
            <div key={i} className="adm-item">
              <div className="adm-item-head"><span>{f.item} {i + 1}</span><RowTools name={`${name} ${i + 1}`} index={i} count={list.length} min={f.optional ? 0 : 1} move={(to) => put(moved(list, i, to))} remove={() => put(without(list, i))} /></div>
              <Form fields={f.fields} data={item} onChange={(x) => put(replaced(list, i, x))} />
            </div>
          ))}
          <button type="button" className="adm-add" onClick={() => put([...list, blank(f.fields)])}><Plus size={16} aria-hidden /> Add {name}</button>
        </div>
      );
    }
  }
}
