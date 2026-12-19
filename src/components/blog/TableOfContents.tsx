import { ListOrdered } from "lucide-react";
import { slugify } from "@/content/helpers";
import type { EditorialBlock } from "./EditorialArticle";

/** Section headings of an article, for the contents box. */
export function articleHeadings(blocks: EditorialBlock[]) {
  return blocks.filter((b): b is Extract<EditorialBlock, { type: "heading" }> => b.type === "heading").map((b) => ({ id: slugify(b.text), text: b.text }));
}

/** "In this post" box linking to each section. Shown only for posts with 3+ sections. */
export function TableOfContents({ blocks }: { blocks: EditorialBlock[] }) {
  const headings = articleHeadings(blocks);
  if (headings.length < 3) return null;
  return (
    <details open className="group mb-10 rounded-lg border border-border/60 bg-secondary/20 px-5 py-4">
      <summary className="flex items-center gap-2 cursor-pointer list-none text-[11px] font-mono uppercase tracking-[0.2em] text-primary select-none">
        <ListOrdered className="w-3.5 h-3.5" />
        In this post
        <span className="ml-auto text-muted-foreground normal-case tracking-normal group-open:hidden">Show</span>
      </summary>
      <ol className="mt-3 space-y-1.5 text-sm">
        {headings.map((h, i) => (
          <li key={h.id} className="flex gap-3">
            <span className="font-mono text-xs text-muted-foreground/70 pt-0.5 w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <a href={`#${h.id}`} className="text-muted-foreground hover:text-primary transition-colors">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
