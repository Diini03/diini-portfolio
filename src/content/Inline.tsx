import { Fragment } from "react";
import { Link } from "react-router-dom";

/**
 * Renders the small set of inline marks the admin editor allows:
 *   **bold**        → emphasised text
 *   ==highlight==   → brand-coloured text
 *   [label](url)    → link (internal paths stay in the app)
 */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          return <span key={i} className="text-foreground font-medium">{p.slice(2, -2)}</span>;
        }
        if (p.startsWith("==") && p.endsWith("==")) {
          return <span key={i} className="text-primary">{p.slice(2, -2)}</span>;
        }
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "text-primary underline-offset-4 hover:underline";
          return href.startsWith("/") ? (
            <Link key={i} to={href} className={cls}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
