/**
 * Content rules shared by the browser editor, the publish API and the build.
 * Plain JavaScript so all three can import the same file.
 */
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const ASSET = /^asset:(?:[a-z0-9][a-z0-9_-]*\/)+[A-Za-z0-9][A-Za-z0-9_-]*\.(?:webp|gif|svg|png|jpg|mp4)$/;
export const UPLOAD = /^uploads\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:webp|gif|png|jpg)$/;

const TONES = ['ink', 'paper', 'surface', 'accent', 'charcoal', 'clear', 'blend', 'navy'];
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

/** Every image path used anywhere in the value, without the "asset:" prefix. */
export function assetRefs(value, out = new Set()) {
  if (typeof value === 'string') { if (value.startsWith('asset:')) out.add(value.slice(6)); }
  else if (Array.isArray(value)) value.forEach((v) => assetRefs(v, out));
  else if (isObj(value)) Object.values(value).forEach((v) => assetRefs(v, out));
  return out;
}

/** Returns readable problems. An empty list means every page can render. */
export function validateProjects(projects) {
  const problems = [];
  if (!Array.isArray(projects) || projects.length === 0) return ['There must be at least one case study.'];
  if (projects.length > 100) return ['Too many case studies.'];
  const slugs = new Set();

  projects.forEach((p, n) => {
    if (!isObj(p)) { problems.push(`Case ${n + 1} is not valid.`); return; }
    const name = typeof p.title === 'string' && p.title.trim() ? p.title.trim() : `Case ${n + 1}`;
    const bad = (m) => { problems.push(`${name}: ${m}`); };
    const str = (o, k, label, required = true) => {
      const v = isObj(o) ? o[k] : undefined;
      if (v === undefined && !required) return;
      if (typeof v !== 'string') bad(`${label} is missing.`);
      else if (required && !v.trim()) bad(`${label} is empty.`);
      else if (v.length > 6000) bad(`${label} is too long.`);
    };
    const strs = (v, label) => {
      if (!Array.isArray(v) || v.length === 0 || v.some((x) => typeof x !== 'string' || !x.trim())) bad(`${label} needs at least one entry, with no empty ones.`);
    };
    const list = (v, label, each) => {
      if (!Array.isArray(v) || v.length === 0) { bad(`${label} needs at least one item.`); return; }
      v.forEach((item, i) => (isObj(item) ? each(item, `${label}, item ${i + 1}`) : bad(`${label}, item ${i + 1} is not valid.`)));
    };
    const image = (v, label) => {
      if (!isObj(v) || typeof v.src !== 'string' || !ASSET.test(v.src)) { bad(`${label} has no image.`); return; }
      str(v, 'alt', `${label} description`);
      for (const k of ['width', 'height']) {
        if (v[k] !== undefined && !(Number.isFinite(v[k]) && v[k] > 0 && v[k] < 20000)) bad(`${label} has an invalid ${k}.`);
      }
      str(v, 'caption', `${label} caption`, false);
    };
    const tone = (o, label) => { if (o.tone !== undefined && !TONES.includes(o.tone)) bad(`${label} has an unknown background.`); };
    const tree = (v, label, depth = 0) => {
      if (!isObj(v) || typeof v.label !== 'string' || depth > 8) { bad(`${label} is not valid.`); return; }
      if (v.children !== undefined) {
        if (!Array.isArray(v.children)) bad(`${label} is not valid.`);
        else v.children.forEach((c) => tree(c, label, depth + 1));
      }
    };

    const block = (b, at) => {
      tone(b, at);
      switch (b.type) {
        case 'rasdHomeComparison': break;
        case 'heading': case 'paragraph': str(b, 'text', `${at} text`); break;
        case 'callout': str(b, 'text', `${at} text`); str(b, 'label', `${at} label`, false); break;
        case 'quote': str(b, 'text', `${at} text`); str(b, 'attribution', `${at} name`); break;
        case 'list': case 'chips': strs(b.items, at); break;
        case 'image': case 'fullBleed': image(b.image, at); break;
        case 'twoUp':
          if (!Array.isArray(b.images) || b.images.length !== 2) bad(`${at} needs exactly two images.`);
          else b.images.forEach((im, i) => image(im, `${at}, image ${i + 1}`));
          break;
        case 'gallery': list(b.images, at, image); break;
        case 'imageTabs': str(b, 'label', `${at} label`); list(b.items, at, (x, l) => { str(x, 'label', `${l} label`); image(x.image, l); }); break;
        case 'compare': image(b.before, `${at}, before`); image(b.after, `${at}, after`); break;
        case 'path': list(b.items, at, (x, l) => str(x, 'label', `${l} text`)); break;
        case 'numbers': list(b.items, at, (x, l) => { str(x, 'value', `${l} number`); str(x, 'label', `${l} label`); }); break;
        case 'cards': list(b.items, at, (x, l) => {
          str(x, 'title', `${l} title`); str(x, 'text', `${l} text`);
          if (x.image !== undefined) image(x.image, l);
          if (x.stats !== undefined) list(x.stats, `${l} figures`, (s, sl) => { str(s, 'value', `${sl} value`); str(s, 'label', `${sl} label`); });
          if (x.logos !== undefined) list(x.logos, `${l} logos`, (s, sl) => { str(s, 'name', `${sl} name`); if (!ASSET.test(s.src)) bad(`${sl} has no image.`); });
          if (x.tree !== undefined) tree(x.tree?.root, l);
        }); break;
        case 'decisions': list(b.items, at, (x, l) => {
          for (const k of ['title', 'problem', 'decision', 'why']) str(x, k, `${l} ${k}`);
          tone(x, l);
          if (x.image !== undefined) image(x.image, l);
          if (x.compare !== undefined) { image(x.compare?.before, `${l}, before`); image(x.compare?.after, `${l}, after`); }
          if (x.levels !== undefined) list(x.levels, `${l} views`, (s, sl) => { str(s, 'label', `${sl} label`); image(s.image, sl); });
        }); break;
        case 'personas': list(b.items, at, (x, l) => { for (const k of ['name', 'role', 'wants', 'frustration']) str(x, k, `${l} ${k}`); image(x.image, l); }); break;
        case 'insights':
          if (!Number.isFinite(b.total)) bad(`${at} needs a total.`);
          list(b.items, at, (x, l) => { for (const k of ['title', 'finding', 'direction']) str(x, k, `${l} ${k}`); if (!Number.isFinite(x.count)) bad(`${l} needs a count.`); });
          break;
        case 'researchPlan': list(b.rows, at, (x, l) => { str(x, 'label', `${l} label`); str(x, 'text', `${l} text`); }); break;
        case 'survey':
          str(b, 'title', `${at} title`);
          if (!Number.isFinite(b.total)) bad(`${at} needs a total.`);
          list(b.items, at, (x, l) => { str(x, 'question', `${l} question`); list(x.options, `${l} answers`, (o, ol) => { str(o, 'label', `${ol} label`); if (!Number.isFinite(o.count)) bad(`${ol} needs a count.`); }); });
          break;
        case 'table':
          strs(b.columns, `${at} columns`);
          if (!Array.isArray(b.rows) || b.rows.some((r) => !Array.isArray(r) || r.length !== b.columns?.length || r.some((c) => typeof c !== 'string'))) bad(`${at} has a row that does not match its columns.`);
          break;
        case 'tree': tree(b.root, at); break;
        case 'video':
          str(b, 'title', `${at} title`);
          if (b.embedUrl !== null && !/^https:\/\/[^\s"'<>]+$/.test(b.embedUrl ?? '')) bad(`${at} needs a link that starts with https://.`);
          break;
        case 'clip': str(b, 'title', `${at} title`); for (const k of ['src', 'poster']) if (!ASSET.test(b[k] ?? '')) bad(`${at} is missing its file.`); break;
        default: bad(`${at} has an unknown type.`);
      }
    };

    if (typeof p.slug !== 'string' || !SLUG.test(p.slug) || p.slug.length > 80) bad('the page link can use only small English letters, numbers and dashes.');
    else if (slugs.has(p.slug)) bad(`the page link "${p.slug}" is used twice.`);
    slugs.add(p.slug);
    // Drafts are never built, so they may be saved half finished.
    if (p.draft === true) { str(p, 'title', 'card title'); if (!Array.isArray(p.sections)) bad('sections are missing.'); return; }
    for (const [k, label] of [['title', 'card title'], ['summary', 'summary'], ['description', 'short description']]) str(p, k, label);
    strs(p.categories, 'tags');
    image(p.cover, 'cover');
    if (isObj(p.cover)) {
      if (!['cover', 'contain'].includes(p.cover.fit)) bad('cover fit is not valid.');
      if (!TONES.includes(p.cover.tone)) bad('cover background is not valid.');
    }
    if (!isObj(p.meta)) bad('project details are missing.');
    else {
      for (const k of ['role', 'timeline', 'domain']) str(p.meta, k, k);
      for (const k of ['company', 'team']) str(p.meta, k, k, false);
      if (!Array.isArray(p.meta.tools) || p.meta.tools.some((x) => typeof x !== 'string')) bad('tools are not valid.');
    }
    if (p.caseStudy !== undefined) { str(p.caseStudy, 'title', 'page title'); str(p.caseStudy, 'subtitle', 'page subtitle'); str(p.caseStudy, 'kicker', 'small heading', false); }
    if (p.quickLook !== undefined) list(p.quickLook?.images, 'top images', image);
    if (!Array.isArray(p.sections)) bad('sections are missing.');
    else {
      const ids = new Set();
      p.sections.forEach((s, i) => {
        const at = `Section ${i + 1}`;
        if (!isObj(s)) { bad(`${at} is not valid.`); return; }
        if (typeof s.id !== 'string' || !SLUG.test(s.id)) bad(`${at} has an invalid id.`);
        else if (ids.has(s.id)) bad(`${at} repeats the id "${s.id}".`);
        ids.add(s.id);
        str(s, 'label', `${at} short name`); str(s, 'question', `${at} heading`); str(s, 'intro', `${at} intro`);
        if (!Array.isArray(s.blocks)) bad(`${at} has no blocks list.`);
        else s.blocks.forEach((b, j) => (isObj(b) ? block(b, `${at}, block ${j + 1}`) : bad(`${at}, block ${j + 1} is not valid.`)));
      });
    }
  });
  if (projects.every((p) => isObj(p) && (p.draft || p.placeholder))) problems.push('At least one case study must be published.');
  return problems;
}
