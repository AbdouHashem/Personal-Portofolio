import type { ProjectTree, ProjectTreeNode } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

function Branch({ node, depth = 0 }: { node: ProjectTreeNode; depth?: number }) {
  return (
    <li className="min-w-0">
      <p className="rounded-xl border border-[var(--line)] bg-[var(--card-c)] px-4 py-3 text-sm font-medium leading-relaxed">
        <AddText text={node.label} />
      </p>
      {!!node.children?.length && (
        <ul className={depth === 0
          ? 'mt-5 grid gap-5 md:grid-cols-2'
          : 'ms-3 mt-3 grid gap-3 border-s border-[var(--line)] ps-3'}>
          {node.children.map((child) => <Branch key={child.label} node={child} depth={depth + 1} />)}
        </ul>
      )}
    </li>
  );
}

/** Semantic nested lists keep the hierarchy readable without a diagram export. */
export function TreeDiagram({ tree }: { tree: ProjectTree }) {
  return (
    <figure aria-label={tree.label} className="min-w-0">
      <ul><Branch node={tree.root} /></ul>
      {tree.caption && <figcaption className="mt-4 text-center text-sm text-[var(--muted-c)]"><AddText text={tree.caption} /></figcaption>}
    </figure>
  );
}
