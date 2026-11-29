interface LogoProps { className?: string; title?: string }

/** Final square-Kufic "Heh" mark (uploaded SVG), rendered in currentColor. */
export function Logo({ className, title }: LogoProps) {
  return (
    <svg viewBox="0 0 706 476" className={className} fill="currentColor" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect x="88.1482" y="123.407" width="617.037" height="88.1482" />
      <rect y="387.851" width="705.184" height="88.148" />
      <rect x="617.036" width="88.1482" height="88.1482" />
      <rect x="352.592" width="88.1482" height="88.1482" />
      <rect x="88.1482" width="88.1482" height="88.1482" />
      <rect x="617.036" y="123.406" width="88.1482" height="352.593" />
      <rect x="352.592" y="123.406" width="88.1482" height="352.593" />
      <rect x="88.1478" y="123.406" width="88.1482" height="352.593" />
    </svg>
  );
}
