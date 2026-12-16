import type { Post, Project } from "./types";

/* Database rows may be older drafts without the newer fields; fill them in. */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export function toProject(r: Row): Project {
  return {
    id: r.id,
    slug: r.slug ?? "",
    title: r.title ?? "",
    description: r.description ?? "",
    category: r.category ?? "",
    stack: Array.isArray(r.stack) ? r.stack : [],
    cover_url: r.cover_url ?? null,
    live_url: r.live_url ?? null,
    github_url: r.github_url ?? null,
    body: r.body ?? "",
    featured: !!r.featured,
    published: r.published !== false,
    sort_order: Number(r.sort_order) || 0,
    details: r.details && typeof r.details === "object" ? r.details : {},
  };
}

export function toPost(r: Row): Post {
  return {
    id: r.id,
    slug: r.slug ?? "",
    title: r.title ?? "",
    excerpt: r.excerpt ?? "",
    category: r.category ?? "",
    cover_url: r.cover_url ?? null,
    body: r.body ?? "",
    blocks: Array.isArray(r.blocks) ? r.blocks : [],
    medium_url: r.medium_url ?? null,
    linkedin_url: r.linkedin_url ?? null,
    substack_url: r.substack_url ?? null,
    featured: !!r.featured,
    published: r.published !== false,
    published_at: (r.published_at ?? "").slice(0, 10),
    details: r.details && typeof r.details === "object" ? r.details : {},
  };
}

/** Columns written for a project (no id / timestamps). */
export function projectRow(p: Project) {
  const { id: _id, ...rest } = p;
  return rest;
}

export function postRow(p: Post) {
  const { id: _id, ...rest } = p;
  return rest;
}
