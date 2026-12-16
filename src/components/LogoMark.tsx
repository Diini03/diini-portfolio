interface LogoMarkProps {
  className?: string;
  /** Draw the mark on a rounded tile (used for app-icon style placements). */
  tile?: boolean;
  title?: string;
}

/**
 * DK signature monogram: the curve of the D doubles as the spine of the K,
 * whose arms are drawn in the accent color. Same geometry as public/favicon.svg.
 */
export function LogoMark({ className = "w-8 h-8", tile = false, title = "Diini Kahiye" }: LogoMarkProps) {
  const sw = tile ? 9 : 10;
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      {tile && <rect width="100" height="100" rx="22" fill="hsl(var(--card))" />}
      <path
        d="M26 24V76M26 24H40A26 26 0 0 1 40 76H26"
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M66 50L80 24M66 50L80 76" fill="none" stroke="hsl(var(--primary))" strokeWidth={sw} strokeLinecap="round" />
    </svg>
  );
}

/** Logo + name, for the navigation bar and footer. */
export function LogoLockup({ className = "", markClassName = "w-6 h-6" }: { className?: string; markClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className={markClassName} title="" />
      <span className="font-display font-semibold tracking-tight text-foreground">Diini Kahiye</span>
    </span>
  );
}
