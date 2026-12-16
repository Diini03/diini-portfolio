import type { EditorialBlock } from "@/components/blog/EditorialArticle";
import type { Post, Project } from "./types";

/** Does the project have its own page, or does the card link straight out? */
export function hasProjectPage(p: Project) {
  const d = p.details;
  return !!(d.longDescription || d.charts?.length || d.codeContent || d.highlights?.length || p.body.trim() || d.stackEntries?.length);
}

export function projectLink(p: Project): { href: string; external: boolean } {
  if (p.live_url && !hasProjectPage(p)) return { href: p.live_url, external: true };
  return { href: `/projects/${p.slug}`, external: false };
}

/** Projects grouped by category, in the order the categories are listed in settings. */
export function groupProjects(projects: Project[], categoryOrder: string[]) {
  const sorted = [...projects].sort((a, b) => a.sort_order - b.sort_order);
  const names = [...categoryOrder];
  sorted.forEach((p) => {
    if (!names.some((n) => n.toLowerCase() === p.category.toLowerCase())) names.push(p.category);
  });
  return names
    .map((name) => ({ name, projects: sorted.filter((p) => p.category.toLowerCase() === name.toLowerCase()) }))
    .filter((g) => g.projects.length > 0);
}

export function blockText(blocks: EditorialBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "lede":
        case "paragraph":
        case "heading":
        case "pullquote":
          return b.text;
        case "figure":
          return b.text ?? "";
        case "wrap":
          return b.text;
        case "callout":
          return `${b.title} ${b.body}`;
        case "takeaways":
          return b.items.join(" ");
        case "stats":
          return b.items.map((i) => `${i.value} ${i.label}`).join(" ");
        default:
          return "";
      }
    })
    .join(" ");
}

export function postReadTime(p: Post) {
  if (p.details.readTime) return p.details.readTime;
  const text = p.blocks.length ? blockText(p.blocks) : p.body;
  return `${Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))} min read`;
}

/** Main outside link for a post (Medium / LinkedIn / Substack). */
export function postExternal(p: Post): { url: string; platform: "Medium" | "LinkedIn" | "Substack" } | null {
  if (p.details.source === "medium" && p.medium_url) return { url: p.medium_url, platform: "Medium" };
  if (p.details.source === "linkedin" && p.linkedin_url) return { url: p.linkedin_url, platform: "LinkedIn" };
  if (p.details.source === "substack" && p.substack_url) return { url: p.substack_url, platform: "Substack" };
  if (p.medium_url) return { url: p.medium_url, platform: "Medium" };
  if (p.linkedin_url) return { url: p.linkedin_url, platform: "LinkedIn" };
  if (p.substack_url) return { url: p.substack_url, platform: "Substack" };
  return null;
}

export function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => (a.published_at < b.published_at ? 1 : -1));
}

export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

export function labelize(s: string) {
  return s.replace(/-/g, " ");
}
