import type { Block, BlockType, ProjectSection } from '@/data/project-types';

/** Describes one editable value. The editor form is generated from these. */
export type Field = {
  key: string;
  label: string;
  hint?: string;
  /** May be left empty; the key is then removed. */
  optional?: boolean;
} & (
  | { kind: 'text' | 'long' | 'number' | 'bool' }
  | { kind: 'select'; options: [value: string | number, label: string][] }
  | { kind: 'image'; caption?: boolean }
  | { kind: 'strings' }
  | { kind: 'images'; min?: number; max?: number }
  | { kind: 'group'; fields: Field[] }
  | { kind: 'list'; item: string; fields: Field[]; max?: number }
  | { kind: 'table' }
);

export interface BlockSpec {
  label: string;
  about: string;
  fields: Field[];
  make?: () => Block;
}

const tone: Field = { key: 'tone', label: 'Background', kind: 'select', optional: true, options: [
  ['paper', 'Paper'], ['surface', 'Surface'], ['clear', 'None'], ['ink', 'Ink'], ['charcoal', 'Charcoal'], ['navy', 'Navy'], ['accent', 'Accent'], ['blend', 'Blend'],
] };
const caption: Field = { key: 'caption', label: 'Caption', kind: 'text', optional: true };
const noImage = () => ({ src: '', alt: '' });

export const blockSpecs: Record<BlockType, BlockSpec> = {
  heading: { label: 'Heading', about: 'A title inside the section', make: () => ({ type: 'heading', text: '' }),
    fields: [{ key: 'text', label: 'Heading', kind: 'text' }] },
  paragraph: { label: 'Text', about: 'A paragraph', make: () => ({ type: 'paragraph', text: '' }),
    fields: [{ key: 'text', label: 'Text', kind: 'long' }] },
  image: { label: 'Image', about: 'One image with a caption', make: () => ({ type: 'image', tone: 'surface', image: noImage() }),
    fields: [{ key: 'image', label: 'Image', kind: 'image', caption: true }, tone] },
  cards: { label: 'Cards', about: 'Title and text, with optional image or figures', make: () => ({ type: 'cards', columns: 2, items: [{ title: '', text: '' }, { title: '', text: '' }] }),
    fields: [
      { key: 'items', label: 'Cards', item: 'Card', kind: 'list', fields: [
        { key: 'title', label: 'Title', kind: 'text' },
        { key: 'text', label: 'Text', kind: 'long' },
        { key: 'image', label: 'Image', kind: 'image', caption: true, optional: true },
        { key: 'stats', label: 'Figures', item: 'Figure', kind: 'list', optional: true, fields: [{ key: 'value', label: 'Value', kind: 'text' }, { key: 'label', label: 'Label', kind: 'text' }] },
      ] },
      { key: 'columns', label: 'Columns', kind: 'select', optional: true, options: [[2, '2'], [3, '3'], [4, '4']] },
      { key: 'ordered', label: 'Number the cards', kind: 'bool', optional: true },
      { key: 'plain', label: 'Light list (no card boxes)', kind: 'bool', optional: true },
      { key: 'contained', label: 'One box around the light list', kind: 'bool', optional: true },
    ] },
  path: { label: 'Steps', about: 'A sequence, one step after another', make: () => ({ type: 'path', items: [{ label: '' }, { label: '' }] }),
    fields: [{ key: 'items', label: 'Steps', item: 'Step', kind: 'list', fields: [{ key: 'label', label: 'Step', kind: 'text' }, { key: 'optional', label: 'Optional step', kind: 'bool', optional: true }] }, caption] },
  compare: { label: 'Before / after', about: 'Two images with a slider', make: () => ({ type: 'compare', before: noImage(), after: noImage() }),
    fields: [
      { key: 'before', label: 'Before', kind: 'image', hint: 'Use the same size for both images.' }, { key: 'after', label: 'After', kind: 'image' },
      { key: 'beforeLabel', label: 'Label before', kind: 'text', optional: true }, { key: 'afterLabel', label: 'Label after', kind: 'text', optional: true }, caption, tone,
    ] },
  imageTabs: { label: 'Image tabs', about: 'Several views of one screen', make: () => ({ type: 'imageTabs', label: '', items: [{ label: '', image: noImage() }, { label: '', image: noImage() }] }),
    fields: [{ key: 'label', label: 'Group name', kind: 'text', hint: 'Read by screen readers.' }, { key: 'items', label: 'Tabs', item: 'Tab', kind: 'list', fields: [{ key: 'label', label: 'Tab name', kind: 'text' }, { key: 'image', label: 'Image', kind: 'image', caption: true }] }, tone] },
  gallery: { label: 'Gallery', about: 'A set of images', make: () => ({ type: 'gallery', images: [noImage()] }),
    fields: [{ key: 'images', label: 'Images', kind: 'images' }, tone] },
  twoUp: { label: 'Two images', about: 'Side by side', make: () => ({ type: 'twoUp', images: [noImage(), noImage()] }),
    fields: [{ key: 'images', label: 'Images', kind: 'images', min: 2, max: 2 }, tone] },
  fullBleed: { label: 'Wide image', about: 'Edge to edge', make: () => ({ type: 'fullBleed', image: noImage() }),
    fields: [{ key: 'image', label: 'Image', kind: 'image', caption: true }, tone] },
  callout: { label: 'Callout', about: 'A highlighted note', make: () => ({ type: 'callout', label: '', text: '' }),
    fields: [{ key: 'label', label: 'Label', kind: 'text', optional: true }, { key: 'text', label: 'Text', kind: 'long' }, { key: 'compact', label: 'Small note', kind: 'bool', optional: true }] },
  numbers: { label: 'Numbers', about: 'Big figures', make: () => ({ type: 'numbers', items: [{ value: '', label: '' }] }),
    fields: [{ key: 'items', label: 'Numbers', item: 'Number', kind: 'list', fields: [{ key: 'value', label: 'Number', kind: 'text' }, { key: 'label', label: 'Label', kind: 'text' }, { key: 'text', label: 'Text', kind: 'long', optional: true }] }] },
  list: { label: 'List', about: 'Short points', make: () => ({ type: 'list', items: [''] }),
    fields: [{ key: 'label', label: 'Label', kind: 'text', optional: true }, { key: 'items', label: 'Points', kind: 'strings' }, { key: 'ordered', label: 'Number the points', kind: 'bool', optional: true }, { key: 'columns', label: 'Layout', kind: 'select', optional: true, options: [[2, 'Two columns']] }] },
  chips: { label: 'Tags', about: 'A row of short labels', make: () => ({ type: 'chips', items: [''] }),
    fields: [{ key: 'label', label: 'Label', kind: 'text', optional: true }, { key: 'items', label: 'Tags', kind: 'strings' }] },
  decisions: { label: 'Design decisions', about: 'Problem, decision and why', make: () => ({ type: 'decisions', items: [{ title: '', problem: '', decision: '', why: '' }] }),
    fields: [{ key: 'items', label: 'Decisions', item: 'Decision', kind: 'list', fields: [
      { key: 'title', label: 'Tab name', kind: 'text', hint: 'Two or three words.' }, { key: 'problem', label: 'Problem', kind: 'long' }, { key: 'decision', label: 'Decision', kind: 'long' }, { key: 'why', label: 'Why', kind: 'long' },
      { key: 'image', label: 'Image', kind: 'image', caption: true, optional: true },
      { key: 'compare', label: 'Before / after', kind: 'group', optional: true, fields: [{ key: 'before', label: 'Before', kind: 'image' }, { key: 'after', label: 'After', kind: 'image' }] },
      { key: 'levels', label: 'Views', item: 'View', kind: 'list', optional: true, fields: [{ key: 'label', label: 'Name', kind: 'text' }, { key: 'image', label: 'Image', kind: 'image', caption: true }] },
      tone,
    ] }] },
  personas: { label: 'Personas', about: 'Who the design is for', make: () => ({ type: 'personas', items: [{ name: '', role: '', quote: '', wants: '', frustration: '', image: noImage() }] }),
    fields: [{ key: 'items', label: 'Personas', item: 'Persona', kind: 'list', fields: [{ key: 'name', label: 'Name', kind: 'text' }, { key: 'role', label: 'Role', kind: 'text' }, { key: 'wants', label: 'Wants', kind: 'long' }, { key: 'frustration', label: 'Frustrated by', kind: 'long' }, { key: 'image', label: 'Portrait', kind: 'image' }] }] },
  insights: { label: 'Research insights', about: 'Finding and direction, with a count', make: () => ({ type: 'insights', total: 0, items: [{ count: 0, title: '', finding: '', direction: '' }] }),
    fields: [{ key: 'total', label: 'Total participants', kind: 'number' }, { key: 'items', label: 'Insights', item: 'Insight', kind: 'list', fields: [{ key: 'count', label: 'Participants', kind: 'number' }, { key: 'title', label: 'Title', kind: 'text' }, { key: 'finding', label: 'Finding', kind: 'long' }, { key: 'direction', label: 'Design direction', kind: 'long' }] }] },
  researchPlan: { label: 'Research plan', about: 'Label and text rows', make: () => ({ type: 'researchPlan', rows: [{ label: '', text: '' }] }),
    fields: [{ key: 'rows', label: 'Rows', item: 'Row', kind: 'list', fields: [{ key: 'label', label: 'Label', kind: 'text' }, { key: 'text', label: 'Text', kind: 'long' }] }] },
  survey: { label: 'Survey results', about: 'Questions with answer counts', make: () => ({ type: 'survey', title: '', total: 0, items: [{ question: '', kind: 'choice', options: [{ label: '', count: 0 }] }] }),
    fields: [{ key: 'title', label: 'Title', kind: 'text' }, { key: 'total', label: 'Total responses', kind: 'number' }, { key: 'items', label: 'Questions', item: 'Question', kind: 'list', fields: [
      { key: 'question', label: 'Question', kind: 'text' }, { key: 'kind', label: 'Chart', kind: 'select', options: [['choice', 'Answers'], ['scale', 'Rating 1–5']] },
      { key: 'options', label: 'Answers', item: 'Answer', kind: 'list', fields: [{ key: 'label', label: 'Answer', kind: 'text' }, { key: 'count', label: 'Responses', kind: 'number' }] },
      { key: 'comments', label: 'Comments', kind: 'strings', optional: true },
    ] }, caption] },
  table: { label: 'Table', about: 'Rows and columns', make: () => ({ type: 'table', caption: '', columns: ['', ''], rows: [['', '']] }),
    fields: [{ key: 'caption', label: 'Description', kind: 'text', hint: 'Read by screen readers.' }, { key: 'rows', label: 'Table', kind: 'table' }] },
  quote: { label: 'Quote', about: 'Real quotes only', make: () => ({ type: 'quote', text: '', attribution: '' }),
    fields: [{ key: 'text', label: 'Quote', kind: 'long' }, { key: 'attribution', label: 'Who said it', kind: 'text' }] },
  video: { label: 'Video', about: 'An embed link', make: () => ({ type: 'video', title: '', embedUrl: '' }),
    fields: [{ key: 'title', label: 'Title', kind: 'text' }, { key: 'embedUrl', label: 'Embed link', kind: 'text', hint: 'The embed link, starting with https://' }, caption] },
  clip: { label: 'Screen recording', about: '', fields: [{ key: 'title', label: 'Title', kind: 'text' }, caption] },
  tree: { label: 'Tree diagram', about: '', fields: [{ key: 'label', label: 'Label', kind: 'text' }, caption] },
  rasdHomeComparison: { label: 'Rasd home comparison', about: '', fields: [] },
};

/** Shown on blocks whose design is made in code. */
export function codeNote(block: Block): string | null {
  if (block.type === 'rasdHomeComparison') return 'This interactive comparison is edited in code. You can move or remove it here.';
  if (block.type === 'image' && block.showcase) return 'This image has an interactive guide made in code. Its image and text can be edited here.';
  if (block.type === 'clip') return 'The recording itself is changed in code.';
  if (block.type === 'tree') return 'The levels of this diagram are changed in code.';
  if (block.type === 'cards' && block.items.some((i) => i.tree || i.logos)) return 'Diagrams and logos inside these cards are changed in code. They stay as they are when you edit the text.';
  if (block.type === 'compare' && block.notes?.length) return 'The pins on this comparison are changed in code.';
  return null;
}

export const newSection = (id: string, label = '', compact = false): ProjectSection =>
  ({ id, label, question: '', intro: '', ...(compact ? { compact } : {}), blocks: [] });
