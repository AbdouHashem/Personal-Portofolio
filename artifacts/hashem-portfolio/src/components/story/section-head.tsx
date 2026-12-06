import type { ReactNode } from 'react';

export function SectionHead({ kicker, title, id, children }: { kicker: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div data-reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div className="min-w-0">
        <p className="kicker section-eyebrow">{kicker}</p>
        <h2 id={id} className="display mt-5 max-w-[18ch] fs-section">{title}</h2>
      </div>
      {children}
    </div>
  );
}
