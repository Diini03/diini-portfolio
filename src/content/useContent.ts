import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { defaultContent } from "./defaults";
import { RESUME_URL } from "@/lib/resume";
import { toPost, toProject } from "./normalize";
import type { Post, Project, SectionKey, SiteContent } from "./types";

// The content tables are newer than the generated types; access them untyped.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

type Remote = {
  projects: Project[];
  posts: Post[];
  sections: Partial<Record<SectionKey, Record<string, unknown>>>;
};

const CACHE_KEY = "site-content-v1";
export const CONTENT_QUERY_KEY = ["site-content"];

function readCache(): Remote | undefined {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Remote) : undefined;
  } catch {
    return undefined;
  }
}

async function fetchRemote(): Promise<Remote> {
  const [projects, posts, sections] = await Promise.all([
    db.from("projects").select("*").eq("published", true).order("sort_order").order("created_at"),
    db.from("blog_posts").select("*").eq("published", true).order("published_at", { ascending: false }),
    db.from("site_content").select("key,data"),
  ]);
  if (projects.error && posts.error) throw projects.error;
  const remote: Remote = {
    projects: (projects.data ?? []).map(toProject),
    posts: (posts.data ?? []).map(toPost),
    sections: Object.fromEntries(((sections.data ?? []) as { key: SectionKey; data: Record<string, unknown> }[]).map((r) => [r.key, r.data])),
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(remote));
  } catch {
    /* storage full or blocked — fine */
  }
  return remote;
}

function mergeBySlug<T extends { slug: string }>(base: T[], extra: T[]) {
  const map = new Map(base.map((x) => [x.slug, x]));
  extra.forEach((x) => map.set(x.slug, x));
  return [...map.values()];
}

/** Combine what the database holds with the built-in defaults. */
export function combine(remote: Remote | undefined): SiteContent {
  if (!remote) return defaultContent;
  const s = remote.sections;
  const settings = { ...defaultContent.settings, ...(s.settings ?? {}) } as SiteContent["settings"];
  const imported = !!settings.imported;
  return {
    // Once imported, the database is the only source: deleted or hidden items stay gone.
    projects: imported ? remote.projects : mergeBySlug(defaultContent.projects, remote.projects),
    posts: imported ? remote.posts : mergeBySlug(defaultContent.posts, remote.posts),
    cv: { ...defaultContent.cv, ...(s.cv ?? {}) } as SiteContent["cv"],
    about: { ...defaultContent.about, ...(s.about ?? {}) } as SiteContent["about"],
    home: { ...defaultContent.home, ...(s.home ?? {}) } as SiteContent["home"],
    gallery: { ...defaultContent.gallery, ...(s.gallery ?? {}) } as SiteContent["gallery"],
    settings,
  };
}

/**
 * All editable site content. Renders instantly from the last visit's copy,
 * then refreshes from the database in the background.
 */
export function useContent() {
  const q = useQuery({
    queryKey: CONTENT_QUERY_KEY,
    queryFn: fetchRemote,
    initialData: readCache,
    initialDataUpdatedAt: 0,
    staleTime: 60_000,
    retry: 1,
  });
  return {
    content: combine(q.data),
    ready: q.data !== undefined || q.isError,
  };
}

/** True once content can be shown (cached, loaded, failed, or after a short wait). */
export function useContentReady(maxWaitMs = 2500) {
  const { ready } = useContent();
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setTimedOut(true), maxWaitMs);
    return () => clearTimeout(t);
  }, [ready, maxWaitMs]);
  return ready || timedOut;
}

/** The downloadable CV: an uploaded PDF if set in admin, else the file shipped with the site. */
export function useResumeUrl() {
  const { cv } = useContent().content;
  return cv.resumeUrl || RESUME_URL;
}
