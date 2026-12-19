import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ProjectTree, ProjectTreeNode } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface BranchProps { node: ProjectTreeNode; depth: number; open: boolean; onToggle: () => void }

function Branch({ node, depth, open, onToggle }: BranchProps) {
  const panelId = useId();
  const kids = node.children ?? [];
  // Below the business lines, opening a node closes its siblings so the tree stays short.
  const [openChild, setOpenChild] = useState<string | null>(null);

  const nodeClass = 'tree-node';
  return (
    <li className="min-w-0">
      {kids.length ? (
        <button type="button" className={nodeClass + ' tree-node-btn'} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          <span className="min-w-0 flex-1 text-start"><AddText text={node.label} /></span>
          <span className="tree-count" aria-hidden>{kids.length}</span>
          <ChevronDown className="tree-chevron" size={18} strokeWidth={1.75} aria-hidden />
        </button>
      ) : (
        <p className={nodeClass}><AddText text={node.label} /></p>
      )}
      {!!kids.length && (
        <div id={panelId} className="tree-panel" data-open={open} role="region" aria-label={node.label}>
          <div className="tree-panel-inner">
            <ul className="tree-children">
              {kids.map((child) => (
                <Branch key={child.label} node={child} depth={depth + 1} open={openChild === child.label} onToggle={() => setOpenChild((prev) => (prev === child.label ? null : child.label))} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </li>
  );
}

function StaticBranch({ node, depth = 0 }: { node: ProjectTreeNode; depth?: number }) {
  return (
    <li className="min-w-0">
      <p className="tree-node">
        <AddText text={node.label} />
      </p>
      {!!node.children?.length && (
        <ul className={depth === 0
          ? 'mt-5 grid gap-5 md:grid-cols-2'
          : 'ms-3 mt-3 grid gap-3 border-s border-[var(--line)] ps-3'}>
          {node.children.map((child) => <StaticBranch key={child.label} node={child} depth={depth + 1} />)}
        </ul>
      )}
    </li>
  );
}

/**
 * Semantic nested lists. Static by default; set `interactive` on the tree to open it one level at a time. The root and its first level start open (collapsed on phones);
 * every node with children is a button that reveals the level below it.
 */
export function TreeDiagram({ tree }: { tree: ProjectTree }) {
  if (!tree.interactive) {
    return (
      <figure aria-label={tree.label} className="min-w-0">
        <ul><StaticBranch node={tree.root} /></ul>
        {tree.caption && <figcaption className="mt-4 text-center text-sm text-[var(--muted-c)]"><AddText text={tree.caption} /></figcaption>}
      </figure>
    );
  }
  const [openSet, setOpenSet] = useState<Set<string>>(() => {
    // Phones start fully collapsed to keep the page short; larger screens open the first level.
    const phone = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
    return new Set(tree.openFirstLevel && !phone ? (tree.root.children ?? []).map((k) => k.label) : []);
  });
  const toggle = (label: string) => setOpenSet((prev) => { const next = new Set(prev); if (next.has(label)) next.delete(label); else next.add(label); return next; });
  const kids = tree.root.children ?? [];
  return (
    <figure aria-label={tree.label} className="min-w-0">
      <p className="tree-node tree-root"><AddText text={tree.root.label} /></p>
      <ul className={'mt-5 grid items-start gap-5 md:grid-cols-2' + (kids.length === 3 ? ' lg:grid-cols-3' : kids.length === 4 ? ' lg:grid-cols-4' : '')}>
        {kids.map((k) => <Branch key={k.label} node={k} depth={1} open={openSet.has(k.label)} onToggle={() => toggle(k.label)} />)}
      </ul>
      {tree.caption && <figcaption className="mt-4 text-center text-sm text-[var(--muted-c)]"><AddText text={tree.caption} /></figcaption>}
    </figure>
  );
}
