import type { EditorialBlock } from "@/components/blog/EditorialArticle";

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type StackEntry = { name: string; role: string };
export type ChartItem = { title: string; image: string; insight?: string };

export type ProjectDetails = {
  /** Longer title used on the project page (card uses `title`). */
  fullTitle?: string;
  date?: string;
  /** Full write-up shown on the project page (card uses `description`). */
  longDescription?: string;
  role?: string;
  tags?: string[];
  tools?: string[];
  stackEntries?: StackEntry[];
  charts?: ChartItem[];
  highlights?: string[];
  keyInsight?: string;
  codeFile?: string;
  codeContent?: string;
  competitionName?: string;
  competitionUrl?: string;
  /** Card image for dark theme; `cover_url` is the main/light image. */
  coverDark?: string;
  /** Home "Selected Work" card. */
  onHome?: boolean;
  homeRank?: number;
  homeTitle?: string;
  homeDescription?: string;
  metric?: string;
};

export type Project = {
  id?: string;
  slug: string;
  title: string;
  /** Short card description. */
  description: string;
  /** Group on the Projects page, e.g. "Business Intelligence". */
  category: string;
  /** Small tech label pieces under the card, joined with " · ". */
  stack: string[];
  cover_url: string | null;
  live_url: string | null;
  github_url: string | null;
  /** Free-form extra write-up (blank-line paragraphs, ## headings, images). */
  body: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  details: ProjectDetails;
};

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export type PostSource = "medium" | "linkedin" | "substack" | "site";
export type PostFormat = "article" | "carousel";

export type PostDetails = {
  tags?: string[];
  readTime?: string;
  source?: PostSource;
  format?: PostFormat;
  highlights?: string[];
  references?: { title: string; url: string }[];
};

export type Post = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_url: string | null;
  /** Plain-text body, used only when there are no blocks. */
  body: string;
  blocks: EditorialBlock[];
  medium_url: string | null;
  linkedin_url: string | null;
  substack_url: string | null;
  featured: boolean;
  published: boolean;
  published_at: string;
  details: PostDetails;
};

/* ------------------------------------------------------------------ */
/* CV                                                                  */
/* ------------------------------------------------------------------ */

export interface CVData {
  /** Site path of the uploaded CV PDF, e.g. "/Diini-Kahiye-CV.pdf". Empty = the file shipped with the site. */
  resumeUrl?: string;
}

/* ------------------------------------------------------------------ */
/* About / Home / Gallery / Settings                                   */
/* ------------------------------------------------------------------ */

export type Certification = { name: string; provider: string; year: string; logo: string; url: string | null };

export type AboutContent = {
  /** Paragraphs. Inline: **bold**, ==highlight==, [text](link). */
  bio: string[];
  photo: string;
  linktreeUrl: string;
  skills: { name: string; skills: string[] }[];
  certifications: Certification[];
};

export const STAT_ICONS = ["chart", "briefcase", "graduation", "check", "star", "award", "code", "users", "globe", "rocket"] as const;
export type StatIcon = (typeof STAT_ICONS)[number];
export const STAT_COLORS = ["primary", "blue", "purple", "green", "pink", "yellow"] as const;
export type StatColor = (typeof STAT_COLORS)[number];

export type TrajectoryItem = { kind: "experience" | "education" | "learning"; role: string; org: string; date: string; note: string };

export type HomeContent = {
  heroName: string;
  /** Paragraphs. Inline: **bold**, ==highlight==, [text](link). */
  heroParagraphs: string[];
  githubUrl: string;
  linkedinUrl: string;
  /** Tabs on "Selected Work". Featured tab is always first. */
  projectTabs: { label: string; category: string }[];
  stats: { icon: StatIcon; value: string; label: string; color: StatColor }[];
  trajectory: TrajectoryItem[];
};

export type GalleryItem = { id: string; title: string; image: string };
export type GalleryContent = {
  intro: string;
  tools: string[];
  dashboards: GalleryItem[];
  photosTitle: string;
  photosIntro: string;
  photos: GalleryItem[];
};

export type SettingsContent = {
  /** True once the built-in content was copied into the database. */
  imported?: boolean;
  importedAt?: string;
  projectCategories: string[];
  postCategories: string[];
};

export type SiteContent = {
  projects: Project[];
  posts: Post[];
  cv: CVData;
  about: AboutContent;
  home: HomeContent;
  gallery: GalleryContent;
  settings: SettingsContent;
};

export type SectionKey = "cv" | "about" | "home" | "gallery" | "settings";
