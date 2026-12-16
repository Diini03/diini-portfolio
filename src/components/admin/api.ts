import { useQuery, useQueryClient } from "@tanstack/react-query";
import { adminClient } from "@/lib/adminClient";
import { defaultContent } from "@/content/defaults";
import { postRow, projectRow, toPost, toProject } from "@/content/normalize";
import { CONTENT_QUERY_KEY } from "@/content/useContent";
import type { Post, Project, SectionKey, SiteContent } from "@/content/types";

// The content tables are newer than the generated types; access them untyped.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const adminDb = adminClient as any;

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

/** Upload a file to the `content` storage folder and return a long-lived link. */
export async function uploadFile(file: File, folder = "uploads"): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await adminClient.storage.from("content").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const { data, error: e2 } = await adminClient.storage.from("content").createSignedUrl(path, TEN_YEARS);
  if (e2 || !data) throw e2 ?? new Error("Could not create a link for the upload");
  return data.signedUrl;
}

export type AdminData = {
  projects: Project[];
  posts: Post[];
  sections: Partial<Record<SectionKey, Record<string, unknown>>>;
  /** The content tables/columns from the latest migration are missing. */
  needsMigration: boolean;
  imported: boolean;
  stats: { total_views: number; total_clicks: number } | null;
  subscribers: Subscriber[];
};

export type Subscriber = { id: string; email: string; source: string | null; subscribed: boolean; created_at: string };

export const ADMIN_QUERY_KEY = ["admin-content"];

async function loadAdminData(): Promise<AdminData> {
  const [projects, posts, sections, stats, subs] = await Promise.all([
    adminDb.from("projects").select("*").order("sort_order").order("created_at"),
    adminDb.from("blog_posts").select("*").order("published_at", { ascending: false }),
    adminDb.from("site_content").select("key,data"),
    adminDb.from("site_stats").select("total_views,total_clicks").eq("id", 1).maybeSingle(),
    adminDb.from("subscribers").select("id,email,source,subscribed,created_at").order("created_at", { ascending: false }),
  ]);
  const projectRows = projects.data ?? [];
  const needsMigration =
    !!sections.error || (projectRows.length > 0 && !("details" in projectRows[0]));
  const sectionMap = Object.fromEntries(
    ((sections.data ?? []) as { key: SectionKey; data: Record<string, unknown> }[]).map((r) => [r.key, r.data]),
  );
  return {
    projects: projectRows.map(toProject),
    posts: (posts.data ?? []).map(toPost),
    sections: sectionMap,
    needsMigration,
    imported: !!(sectionMap.settings as { imported?: boolean } | undefined)?.imported,
    stats: stats.data ?? null,
    subscribers: subs.data ?? [],
  };
}

export function useAdminData() {
  return useQuery({ queryKey: ADMIN_QUERY_KEY, queryFn: loadAdminData, staleTime: 30_000 });
}

/** After any change: reload the admin data and make the public site fetch fresh content. */
export function useRefresh() {
  const qc = useQueryClient();
  return async () => {
    try {
      localStorage.removeItem("site-content-v1");
    } catch {
      /* ignore */
    }
    await Promise.all([
      qc.invalidateQueries({ queryKey: ADMIN_QUERY_KEY }),
      qc.invalidateQueries({ queryKey: CONTENT_QUERY_KEY }),
    ]);
  };
}

/** Section content as stored, falling back to the built-in version. */
export function sectionValue<K extends SectionKey>(data: AdminData | undefined, key: K): SiteContent[K] {
  const stored = data?.sections[key];
  return { ...defaultContent[key], ...(stored ?? {}) } as SiteContent[K];
}

function friendly(error: { message?: string; code?: string } | null): string {
  if (!error) return "";
  const m = error.message ?? "Something went wrong";
  if (m.includes("duplicate key") || error.code === "23505") return "That link name (slug) is already used by another item.";
  if (m.includes("row-level security")) return "Your account is not allowed to change this. Sign in with the admin account.";
  if (m.includes("details") || m.includes("blocks") || m.includes("site_content"))
    return "The database needs the latest update first (see the banner on the Overview page).";
  return m;
}

export async function saveSection<K extends SectionKey>(key: K, data: SiteContent[K]) {
  const { error } = await adminDb.from("site_content").upsert({ key, data }, { onConflict: "key" });
  if (error) throw new Error(friendly(error));
}

export async function saveProject(p: Project): Promise<Project> {
  const row = projectRow(p);
  const q = p.id
    ? adminDb.from("projects").update(row).eq("id", p.id).select("*").single()
    : adminDb.from("projects").insert(row).select("*").single();
  const { data, error } = await q;
  if (error) throw new Error(friendly(error));
  return toProject(data);
}

export async function savePost(p: Post): Promise<Post> {
  const row = postRow(p);
  const q = p.id
    ? adminDb.from("blog_posts").update(row).eq("id", p.id).select("*").single()
    : adminDb.from("blog_posts").insert(row).select("*").single();
  const { data, error } = await q;
  if (error) throw new Error(friendly(error));
  return toPost(data);
}

export async function patchRow(table: "projects" | "blog_posts", id: string, patch: Record<string, unknown>) {
  const { error } = await adminDb.from(table).update(patch).eq("id", id);
  if (error) throw new Error(friendly(error));
}

export async function deleteRow(table: "projects" | "blog_posts", id: string) {
  const { error } = await adminDb.from(table).delete().eq("id", id);
  if (error) throw new Error(friendly(error));
}

/**
 * Copy the content that ships with the site into the database. Items that are
 * already there (same slug / same section) are left untouched.
 */
export async function importBuiltInContent(existing: AdminData) {
  const haveProjects = new Set(existing.projects.map((p) => p.slug));
  const havePosts = new Set(existing.posts.map((p) => p.slug));
  const newProjects = defaultContent.projects.filter((p) => !haveProjects.has(p.slug)).map(projectRow);
  const newPosts = defaultContent.posts.filter((p) => !havePosts.has(p.slug)).map(postRow);

  if (newProjects.length) {
    const { error } = await adminDb.from("projects").insert(newProjects);
    if (error) throw new Error(friendly(error));
  }
  if (newPosts.length) {
    const { error } = await adminDb.from("blog_posts").insert(newPosts);
    if (error) throw new Error(friendly(error));
  }
  for (const key of ["cv", "about", "home", "gallery"] as const) {
    if (!existing.sections[key]) await saveSection(key, defaultContent[key]);
  }
  await saveSection("settings", {
    ...sectionValue(existing, "settings"),
    imported: true,
    importedAt: new Date().toISOString(),
  });
  return { projects: newProjects.length, posts: newPosts.length };
}

export const MIGRATION_FILE = "supabase/migrations/20261216120000_admin_full_content.sql";
export const LOVABLE_PROMPT = `Please run the database migration in ${MIGRATION_FILE} exactly as written (it adds a details column to projects, details and blocks columns to blog_posts, and a site_content table with admin-only write policies). Do not change any app code.`;
