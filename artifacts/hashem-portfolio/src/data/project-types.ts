import type { DecisionItem } from '@/components/work/decisions';
/**
 * Case-study content model. Every project page, card, filter and
 * "other projects" link is derived from these types — see docs/AUTHORING-PROJECTS.md.
 * Any text may contain the literal token [ADD] (or [ADD something]); it renders highlighted.
 */

export interface ProjectImage {
  src: string;
  /** Optional intrinsic dimensions; a stable 16:9 frame is used when omitted. */
  width?: number;
  height?: number;
  /** Describe what the image shows, not what it is ("Mega menu grouped by business line"). */
  alt: string;
  caption?: string;
}

/** Backdrop used behind contained (non-photographic) imagery. */
export type Tone = 'ink' | 'paper' | 'surface' | 'accent' | 'charcoal' | 'clear' | 'blend' | 'navy';

export interface CoverImage extends ProjectImage {
  /** 'cover' crops to fill; 'contain' floats the artwork on the tone backdrop. */
  fit: 'cover' | 'contain';
  tone: Tone;
}

export interface ProjectTreeNode {
  label: string;
  children?: ProjectTreeNode[];
}

export interface ProjectTree {
  label: string;
  root: ProjectTreeNode;
  caption?: string;
  /** Nodes with children become buttons that open the level below. Off by default. */
  interactive?: boolean;
  /** With `interactive`, start with the first level (under the root) already open. */
  openFirstLevel?: boolean;
}

export type SurveyItem = {
  question: string;
  /** 'choice': labelled answers as horizontal bars. 'scale': a 1–5 rating as columns. */
  kind: 'choice' | 'scale';
  comments?: string[];
  /** Response counts, not percentages. */
  options: { label: string; count: number }[];
};

export type Block =
  | { type: 'rasdHomeComparison' }
  | { type: 'insights'; total: number; items: { count: number; title: string; finding: string; direction: string }[] }
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; label?: string; items: string[]; ordered?: boolean; /** Two columns, no markers: for short takeaways. */ columns?: 2 }
  | { type: 'chips'; label?: string; items: string[] }
  | { type: 'image'; image: ProjectImage; showcase?: 'rasd'; tone?: Tone }
  | { type: 'decisions'; items: DecisionItem[] }
  | { type: 'compare'; before: ProjectImage; after: ProjectImage; beforeLabel?: string; afterLabel?: string; caption?: string; tone?: Tone; notes?: { side: 'before' | 'after'; x: number; y: number; title: string; text?: string }[] }
  | { type: 'twoUp'; images: [ProjectImage, ProjectImage]; tone?: Tone }
  | { type: 'gallery'; images: ProjectImage[]; tone?: Tone }
  /** Views of one screen in a single frame, switched with tabs (menu states, breakpoints). */
  | { type: 'imageTabs'; label: string; items: { label: string; image: ProjectImage }[]; tone?: Tone }
  | { type: 'fullBleed'; image: ProjectImage; tone?: Tone }
  | { type: 'quote'; text: string; attribution: string }
  | { type: 'callout'; label?: string; text: string; /** Small note: body-size text and tighter padding. */ compact?: boolean }
  /** Compact persona cards: avatar, role, quote, one want and one frustration. */
  | { type: 'personas'; items: { name: string; role: string; quote: string; wants: string; frustration: string; image: ProjectImage }[] }
  | { type: 'researchPlan'; rows: { label: string; text: string }[] }
  | { type: 'survey'; title: string; total: number; items: SurveyItem[]; caption?: string }
  | { type: 'numbers'; items: { value: string; label: string; text?: string }[] }
  | { type: 'cards'; ordered?: boolean; columns?: 2 | 3 | 4; contained?: boolean; /** Light list: no card boxes, body-size titles. */ plain?: boolean; items: { title: string; text: string; image?: ProjectImage; tree?: ProjectTree; stats?: { value: string; label: string }[]; /** Small brand marks, shown on light tiles under the text. */ logos?: { name: string; src: string }[] }[] }
  | ({ type: 'tree' } & ProjectTree)
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] }
  /** A stepped hierarchy, e.g. an information-architecture path. */
  | { type: 'path'; items: { label: string; optional?: boolean }[]; caption?: string }
  /** embedUrl must be a real embeddable URL. Use null until one exists — never a made-up link. */
  | { type: 'video'; title: string; embedUrl: string | null; caption?: string }
  /** A short, silent screen recording bundled with the site. Plays only when the reader presses play. */
  | { type: 'clip'; title: string; src: string; poster: string; width: number; height: number; caption?: string };

export type BlockType = Block['type'];

export interface ProjectSection {
  /** Anchor id, unique within the project ("context"). */
  id: string;
  /** Short label used in the numbered kicker and contents rail ("Context"). */
  label: string;
  /** Section headline, written as a short question. */
  question: string;
  /** 2–3 lines that answer the question before the visuals. */
  intro: string;
  /** Supporting section: smaller heading, no big cards. */
  compact?: boolean;
  logo?: { src: string; darkSrc: string; alt: string };
  blocks: Block[];
}

export interface ProjectMeta {
  /** Shown as the first chip, e.g. the agency or employer the work was done for. */
  company?: string;
  role: string;
  timeline: string;
  team?: string;
  domain: string;
  tools: string[];
}

export interface Project {
  /** URL segment: /work/:slug. Lowercase, hyphenated, unique. */
  slug: string;
  title: string;
  /** Optional editorial header; card title and summary remain unchanged. */
  caseStudy?: {
    /** Eyebrow above the title. Leave empty to hide it. */
    kicker: string;
    title: string;
    subtitle: string;
    hideCover?: boolean;
    hideTools?: boolean;
    hideSectionLines?: boolean;
  };
  /** Swipeable strip of UI shots shown under the header, for a quick look at the result. */
  quickLook?: { label?: string; images: ProjectImage[] };
  /** One line under the page title and in the meta description. */
  summary: string;
  /** Two short lines for the home-page card. */
  description: string;
  /** 2–3 chips. Also feed the home-page filter row automatically. */
  categories: string[];
  cover: CoverImage;
  meta: ProjectMeta;
  /** Context → Problem → Process → Solution → Impact. Empty array = "being written" page. */
  sections: ProjectSection[];
  /** True while the entry is a labelled placeholder. */
  placeholder?: boolean;
  comingSoon?: boolean;
  /** Saved in /admin but left out of the published site. */
  draft?: boolean;
}
