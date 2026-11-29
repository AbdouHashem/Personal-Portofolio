import { Fragment } from 'react';

const ADD = /(\[ADD[^\]]*\])/g;

/** Renders text, highlighting any [ADD …] token so missing content is never mistaken for real content. */
export function AddText({ text }: { text: string }) {
  const parts = text.split(ADD);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <mark key={i} className="todo-mark">{p}</mark> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

/** Plain string for attributes (alt, aria-label, <title>). */
export const plain = (text: string) => text;
