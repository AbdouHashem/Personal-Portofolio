import type { ReactNode } from 'react';

export function SectionHead({ kicker, title, id, children, showDivider = true }: { kicker: string; title: string; id: string; children?: ReactNode; showDivider?: boolean }) {
  return (
    <div data-reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div className="min-w-0">
        <p className="kicker">{kicker}</p>
        <h2 id={id} className="display mt-5 max-w-[18ch] text-[clamp(2.5rem,5vw,3.5rem)]">{title}</h2>
        {showDivider && <div className="pixel-divider mt-6" aria-hidden><span /><span /><span /></div>}
      </div>
      {children}
    </div>
  );
}
