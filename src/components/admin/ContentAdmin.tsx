import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Eye, EyeOff, Image as ImageIcon, Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { EditorialArticle } from "@/components/blog/EditorialArticle";
import { labelize, postReadTime, slugify } from "@/content/helpers";
import type { Post, Project } from "@/content/types";
import { deleteRow, patchRow, savePost, saveProject, sectionValue, useAdminData, useRefresh } from "./api";
import { BlockEditor } from "./BlockEditor";
import { confirmLeave, useDraft } from "./draft";
import { Area, Badge, Btn, Field, IconBtn, ImageInput, ListEditor, PageTitle, Panel, SaveBar, Select, StringList, Tags, Text, Toggle } from "./ui";

/* ------------------------------------------------------------------ */
/* Shared list                                                         */
/* ------------------------------------------------------------------ */

type Row = { id?: string; slug: string; title: string; published: boolean; featured: boolean; cover_url: string | null };

function ItemList<T extends Row>({
  items,
  table,
  meta,
  onEdit,
  onNew,
  newLabel,
  filters,
  reorder,
  publicPath,
}: {
  items: T[];
  table: "projects" | "blog_posts";
  meta: (r: T) => ReactNode;
  onEdit: (r: T) => void;
  onNew: () => void;
  newLabel: string;
  filters: string[];
  reorder?: (from: number, to: number, visible: T[]) => void;
  publicPath: (r: T) => string;
}) {
  const refresh = useRefresh();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | "live" | "draft">("all");
  const [filter, setFilter] = useState("all");
  const visible = items.filter((r) => {
    const text = `${r.title} ${r.slug}`.toLowerCase();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cat = (r as any).category as string;
    return (
      text.includes(q.toLowerCase()) &&
      (status === "all" || (status === "live" ? r.published : !r.published)) &&
      (filter === "all" || cat === filter)
    );
  });
  const canReorder = !!reorder && !q && status === "all";

  const act = async (fn: () => Promise<void>, ok: string) => {
    try {
      await fn();
      await refresh();
      toast.success(ok);
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="rounded-xl border border-border/70 bg-card/60 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-border/60">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="w-full rounded-lg border border-border bg-background/70 pl-9 pr-3 py-2 text-[15px] sm:text-sm outline-none focus:border-primary"
          />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-border bg-background/70 px-3 py-2 text-sm">
          <option value="all">All categories</option>
          {filters.map((f) => (
            <option key={f} value={f}>
              {labelize(f)}
            </option>
          ))}
        </select>
        <div className="flex rounded-lg border border-border overflow-hidden text-sm">
          {(["all", "live", "draft"] as const).map((s) => (
            <button key={s} type="button" onClick={() => setStatus(s)} className={`px-3 py-2 capitalize ${status === s ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              {s === "draft" ? "hidden" : s}
            </button>
          ))}
        </div>
        <Btn variant="primary" onClick={onNew}>
          <Plus className="w-4 h-4" /> {newLabel}
        </Btn>
      </div>
      <ul className="divide-y divide-border/50">
        {visible.map((r, i) => (
          <li key={r.id ?? r.slug} className="flex items-center gap-3 px-3 py-2.5 hover:bg-muted/30 transition-colors">
            <button type="button" onClick={() => onEdit(r)} className="flex items-center gap-3 flex-1 min-w-0 text-left">
              <div className="w-14 h-10 sm:w-16 sm:h-11 shrink-0 rounded-md border border-border/60 bg-muted/40 overflow-hidden flex items-center justify-center">
                {r.cover_url ? <img src={r.cover_url} alt="" className="w-full h-full object-cover" loading="lazy" /> : <ImageIcon className="w-4 h-4 text-muted-foreground/50" />}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{r.title || "Untitled"}</div>
                <div className="text-xs text-muted-foreground truncate">{meta(r)}</div>
              </div>
            </button>
            <div className="hidden md:flex items-center gap-1.5">
              {r.featured && <Badge tone="star"><Star className="w-3 h-3" /> Featured</Badge>}
              <Badge tone={r.published ? "live" : "draft"}>{r.published ? "Live" : "Hidden"}</Badge>
            </div>
            <div className="flex items-center">
              {canReorder && (
                <>
                  <IconBtn title="Move up" onClick={() => reorder!(i, i - 1, visible)}><ArrowUp className="w-4 h-4" /></IconBtn>
                  <IconBtn title="Move down" onClick={() => reorder!(i, i + 1, visible)}><ArrowDown className="w-4 h-4" /></IconBtn>
                </>
              )}
              <IconBtn title={r.featured ? "Remove from featured" : "Feature on home"} onClick={() => act(() => patchRow(table, r.id!, { featured: !r.featured }), r.featured ? "Removed from featured" : "Featured on home")}>
                <Star className={`w-4 h-4 ${r.featured ? "fill-primary text-primary" : ""}`} />
              </IconBtn>
              <IconBtn title={r.published ? "Hide from site" : "Publish"} onClick={() => act(() => patchRow(table, r.id!, { published: !r.published }), r.published ? "Hidden from the site" : "Published")}>
                {r.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </IconBtn>
              <a href={publicPath(r)} target="_blank" rel="noopener noreferrer" title="Open on site" className="hidden sm:inline-flex p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60">
                <ExternalLink className="w-4 h-4" />
              </a>
              <IconBtn title="Edit" onClick={() => onEdit(r)}><Pencil className="w-4 h-4" /></IconBtn>
              <IconBtn
                title="Delete"
                danger
                onClick={() => {
                  if (confirm(`Delete “${r.title}” permanently? This cannot be undone. (Tip: hiding keeps it.)`)) act(() => deleteRow(table, r.id!), "Deleted");
                }}
              >
                <Trash2 className="w-4 h-4" />
              </IconBtn>
            </div>
          </li>
        ))}
        {!visible.length && <li className="p-10 text-center text-sm text-muted-foreground">{items.length ? "Nothing matches your search." : "Nothing here yet."}</li>}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Editor frame                                                        */
/* ------------------------------------------------------------------ */

function EditorFrame({
  title,
  onBack,
  tabs,
  tab,
  setTab,
  children,
  viewUrl,
}: {
  title: string;
  onBack: () => void;
  tabs: string[];
  tab: string;
  setTab: (t: string) => void;
  children: ReactNode;
  viewUrl?: string;
}) {
  return (
    <div>
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to list
      </button>
      <PageTitle
        title={title}
        actions={
          viewUrl && (
            <a href={viewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:border-primary/50">
              <ExternalLink className="w-4 h-4" /> View on site
            </a>
          )
        }
      />
      <div className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-border/70 mb-6 -mx-1 px-1 [scrollbar-width:none]">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3.5 py-2 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors ${tab === t ? "border-primary text-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

function useSaver<T>(saveFn: (v: T) => Promise<T>, onSaved: (v: T) => void) {
  const refresh = useRefresh();
  const [saving, setSaving] = useState(false);
  const run = async (v: T) => {
    setSaving(true);
    try {
      const saved = await saveFn(v);
      await refresh();
      onSaved(saved);
      toast.success("Saved — the live site is updated");
    } catch (e) {
      toast.error((e as Error).message);
    }
    setSaving(false);
  };
  return { saving, run };
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const newProject = (category: string, order: number): Project => ({
  slug: "",
  title: "",
  description: "",
  category,
  stack: [],
  cover_url: null,
  live_url: null,
  github_url: null,
  body: "",
  featured: false,
  published: false,
  sort_order: order,
  details: { date: String(new Date().getFullYear()) },
});

function ProjectEditor({ initial, categories, onClose }: { initial: Project; categories: string[]; onClose: () => void }) {
  const [source, setSource] = useState(initial);
  const { draft: p, setDraft, patch, dirty, reset } = useDraft<Project>(source);
  const [tab, setTab] = useState("Card");
  const d = p.details;
  const setD = (x: Partial<Project["details"]>) => setDraft((cur) => ({ ...cur, details: { ...cur.details, ...x } }));
  const saver = useSaver(saveProject, (saved) => setSource(saved));
  const save = () => {
    if (!p.title.trim()) return toast.error("Give the project a title");
    saver.run({ ...p, title: p.title.trim(), slug: slugify(p.slug || p.title) });
  };
  const cats = categories.includes(p.category) || !p.category ? categories : [p.category, ...categories];

  return (
    <EditorFrame
      title={p.id ? p.title || "Untitled project" : "New project"}
      onBack={() => confirmLeave() && onClose()}
      tabs={["Card", "Project page", "Images", "Code", "Home page"]}
      tab={tab}
      setTab={setTab}
      viewUrl={p.id ? (p.live_url && !d.longDescription ? p.live_url : `/projects/${p.slug}`) : undefined}
    >
      {tab === "Card" && (
        <>
          <Panel title="Basics" description="What shows on the project card.">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Title *"><Text value={p.title} onChange={(v) => patch({ title: v })} /></Field>
              <Field label="Link name" hint={`/projects/${slugify(p.slug || p.title) || "…"}`}>
                <Text value={p.slug} placeholder={slugify(p.title)} onChange={(v) => patch({ slug: v })} mono />
              </Field>
              <Field label="Category">
                <Select value={p.category} onChange={(v) => patch({ category: v })} options={cats} />
              </Field>
              <Field label="Tech label on the card" hint="e.g. Python · Pandas · Seaborn">
                <Tags value={p.stack} onChange={(v) => patch({ stack: v })} />
              </Field>
            </div>
            <Field label="Short description"><Area rows={3} value={p.description} onChange={(v) => patch({ description: v })} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Live link" hint="If the project has no page content, the card opens this link."><Text value={p.live_url} placeholder="https://" onChange={(v) => patch({ live_url: v || null })} /></Field>
              <Field label="GitHub / code link"><Text value={p.github_url} placeholder="https://github.com/…" onChange={(v) => patch({ github_url: v || null })} /></Field>
            </div>
          </Panel>
          <Panel title="Visibility">
            <div className="grid sm:grid-cols-2 gap-3">
              <Toggle checked={p.published} onChange={(v) => patch({ published: v })} label="Published" hint="Visible on the site" />
              <Toggle checked={p.featured} onChange={(v) => patch({ featured: v })} label="Featured" hint="Shown in the Featured tab on the home page" />
            </div>
          </Panel>
          <Panel title="Card image">
            <div className="grid sm:grid-cols-2 gap-6">
              <ImageInput label="Cover image" value={p.cover_url} onChange={(v) => patch({ cover_url: v })} />
              <ImageInput label="Dark-mode cover (optional)" value={d.coverDark} onChange={(v) => setD({ coverDark: v ?? undefined })} />
            </div>
          </Panel>
        </>
      )}

      {tab === "Project page" && (
        <>
          <Panel title="Header">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Page title (optional)" hint="Leave empty to use the card title"><Text value={d.fullTitle} onChange={(v) => setD({ fullTitle: v || undefined })} /></Field>
              <Field label="Date / year"><Text value={d.date} onChange={(v) => setD({ date: v || undefined })} /></Field>
              <Field label="Your role"><Text value={d.role} onChange={(v) => setD({ role: v || undefined })} placeholder="Data analysis · BI dashboarding" /></Field>
            </div>
            <Field label="Full description"><Area rows={7} value={d.longDescription} onChange={(v) => setD({ longDescription: v || undefined })} /></Field>
            <Field label="Key insight (optional)"><Area rows={2} value={d.keyInsight} onChange={(v) => setD({ keyInsight: v || undefined })} /></Field>
          </Panel>
          <Panel title="Stack" description="Each tool and what it was used for. If empty, the tools list is shown instead.">
            <ListEditor
              items={d.stackEntries}
              onChange={(v) => setD({ stackEntries: v })}
              title={(s) => `${s.name} — ${s.role}`}
              create={() => ({ name: "", role: "" })}
              addLabel="Add tool"
              render={(s, set) => (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Tool"><Text value={s.name} onChange={(v) => set({ name: v })} /></Field>
                  <Field label="Used for"><Text value={s.role} onChange={(v) => set({ role: v })} /></Field>
                </div>
              )}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Tools"><Tags value={d.tools} onChange={(v) => setD({ tools: v })} /></Field>
              <Field label="Tags"><Tags value={d.tags} onChange={(v) => setD({ tags: v })} /></Field>
            </div>
          </Panel>
          <Panel title="Key highlights">
            <StringList items={d.highlights} onChange={(v) => setD({ highlights: v })} addLabel="Add highlight" />
          </Panel>
          <Panel title="Competition / award (optional)">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name"><Text value={d.competitionName} onChange={(v) => setD({ competitionName: v || undefined })} /></Field>
              <Field label="Link"><Text value={d.competitionUrl} onChange={(v) => setD({ competitionUrl: v || undefined })} /></Field>
            </div>
          </Panel>
          <Panel title="Extra write-up (optional)" description="Blank line = new paragraph · ## Heading · > quote · ![caption](image link)">
            <Area rows={8} value={p.body} onChange={(v) => patch({ body: v })} />
          </Panel>
        </>
      )}

      {tab === "Images" && (
        <Panel title="Visualizations" description="Charts and screenshots shown on the project page.">
          <ListEditor
            items={d.charts}
            onChange={(v) => setD({ charts: v })}
            title={(c) => c.title}
            create={() => ({ title: "", image: "" })}
            addLabel="Add image"
            render={(c, set) => (
              <div className="grid sm:grid-cols-2 gap-6">
                <ImageInput value={c.image} onChange={(v) => set({ image: v ?? "" })} />
                <div className="space-y-4">
                  <Field label="Title"><Text value={c.title} onChange={(v) => set({ title: v })} /></Field>
                  <Field label="Insight (optional)"><Area rows={3} value={c.insight} onChange={(v) => set({ insight: v || undefined })} /></Field>
                </div>
              </div>
            )}
          />
        </Panel>
      )}

      {tab === "Code" && (
        <Panel title="Code snippet" description="Shown with syntax colours and a copy button.">
          <Field label="File name" hint="The extension picks the colouring: .py, .sql, .js, .ts, .r"><Text value={d.codeFile} onChange={(v) => setD({ codeFile: v || undefined })} mono placeholder="analysis.py" /></Field>
          <Field label="Code"><Area rows={18} value={d.codeContent} onChange={(v) => setD({ codeContent: v || undefined })} mono /></Field>
        </Panel>
      )}

      {tab === "Home page" && (
        <Panel title="Selected Work on the home page" description="Featured projects always show in the first tab. Turn this on to also show it in its category tab.">
          <Toggle checked={!!d.onHome} onChange={(v) => setD({ onHome: v })} label="Show in its category tab" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Home title (optional)"><Text value={d.homeTitle} onChange={(v) => setD({ homeTitle: v || undefined })} /></Field>
            <Field label="Order on home" hint="Lower numbers come first"><Text type="number" value={d.homeRank?.toString()} onChange={(v) => setD({ homeRank: v === "" ? undefined : Number(v) })} /></Field>
          </div>
          <Field label="Home description (optional)"><Area rows={3} value={d.homeDescription} onChange={(v) => setD({ homeDescription: v || undefined })} /></Field>
          <Field label="Highlight line" hint="e.g. 99.07% accuracy across 5 CNN models"><Text value={d.metric} onChange={(v) => setD({ metric: v || undefined })} /></Field>
        </Panel>
      )}

      <SaveBar dirty={dirty || !p.id} saving={saver.saving} onSave={save} onReset={p.id ? reset : undefined} />
    </EditorFrame>
  );
}

export function ProjectsAdmin() {
  const { data } = useAdminData();
  const refresh = useRefresh();
  const [editing, setEditing] = useState<Project | null>(null);
  const categories = sectionValue(data, "settings").projectCategories;
  const projects = useMemo(() => [...(data?.projects ?? [])].sort((a, b) => a.sort_order - b.sort_order), [data]);

  if (editing) return <ProjectEditor initial={editing} categories={categories} onClose={() => setEditing(null)} />;

  const reorder = async (from: number, to: number, visible: Project[]) => {
    if (to < 0 || to >= visible.length) return;
    const next = [...visible];
    const [x] = next.splice(from, 1);
    next.splice(to, 0, x);
    try {
      await Promise.all(next.map((p, i) => ((i + 1) * 10 !== p.sort_order ? patchRow("projects", p.id!, { sort_order: (i + 1) * 10 }) : null)));
      await refresh();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div>
      <PageTitle title="Projects" subtitle={`${projects.length} projects · use the arrows to change the order`} />
      <ItemList<Project>
        items={projects}
        table="projects"
        filters={[...new Set([...categories, ...projects.map((p) => p.category)])]}
        meta={(p) => `${p.category} · /${p.slug}`}
        onEdit={setEditing}
        onNew={() => setEditing(newProject(categories[0] ?? "", (projects.length + 1) * 10))}
        newLabel="New project"
        reorder={reorder}
        publicPath={(p) => `/projects/${p.slug}`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Blog posts                                                          */
/* ------------------------------------------------------------------ */

const today = () => new Date().toISOString().slice(0, 10);
const newPost = (category: string): Post => ({
  slug: "",
  title: "",
  excerpt: "",
  category,
  cover_url: null,
  body: "",
  blocks: [{ type: "lede", text: "" }],
  medium_url: null,
  linkedin_url: null,
  substack_url: null,
  featured: false,
  published: false,
  published_at: today(),
  details: { format: "article", source: "site", tags: [] },
});

function PostEditor({ initial, categories, onClose }: { initial: Post; categories: string[]; onClose: () => void }) {
  const [source, setSource] = useState(initial);
  const { draft: p, setDraft, patch, dirty, reset } = useDraft<Post>(source);
  const [tab, setTab] = useState("Write");
  const d = p.details;
  const setD = (x: Partial<Post["details"]>) => setDraft((cur) => ({ ...cur, details: { ...cur.details, ...x } }));
  const saver = useSaver(savePost, (saved) => setSource(saved));
  const save = () => {
    if (!p.title.trim()) return toast.error("Give the post a title");
    saver.run({ ...p, title: p.title.trim(), slug: slugify(p.slug || p.title) });
  };
  const cats = categories.includes(p.category) || !p.category ? categories : [p.category, ...categories];

  return (
    <EditorFrame
      title={p.id ? p.title || "Untitled post" : "New post"}
      onBack={() => confirmLeave() && onClose()}
      tabs={["Write", "Details", "Preview"]}
      tab={tab}
      setTab={setTab}
      viewUrl={p.id ? `/blog/${p.slug}` : undefined}
    >
      {tab === "Write" && (
        <>
          <Panel>
            <Field label="Title *"><Text value={p.title} onChange={(v) => patch({ title: v })} /></Field>
            <Field label="Short summary" hint="Shown on cards and in search results."><Area rows={3} value={p.excerpt} onChange={(v) => patch({ excerpt: v })} /></Field>
          </Panel>
          <Panel title="Article" description="Build the post from blocks. Use the arrows to reorder.">
            <BlockEditor blocks={p.blocks} onChange={(b) => patch({ blocks: b })} />
            {p.blocks.length === 0 && (
              <Field label="…or plain text" hint="Blank line = new paragraph · ## Heading · > quote · ![caption](image link)">
                <Area rows={10} value={p.body} onChange={(v) => patch({ body: v })} />
              </Field>
            )}
          </Panel>
        </>
      )}

      {tab === "Details" && (
        <>
          <Panel title="Publishing">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Link name" hint={`/blog/${slugify(p.slug || p.title) || "…"}`}><Text value={p.slug} placeholder={slugify(p.title)} onChange={(v) => patch({ slug: v })} mono /></Field>
              <Field label="Publish date"><Text type="date" value={p.published_at} onChange={(v) => patch({ published_at: v })} /></Field>
              <Field label="Category"><Select value={p.category} onChange={(v) => patch({ category: v })} options={cats.map((c) => ({ value: c, label: labelize(c) }))} /></Field>
              <Field label="Read time" hint={`Leave empty to calculate (${postReadTime({ ...p, details: { ...d, readTime: undefined } })})`}>
                <Text value={d.readTime} onChange={(v) => setD({ readTime: v || undefined })} placeholder="5 min read" />
              </Field>
            </div>
            <Field label="Tags"><Tags value={d.tags} onChange={(v) => setD({ tags: v })} /></Field>
            <div className="grid sm:grid-cols-2 gap-3">
              <Toggle checked={p.published} onChange={(v) => patch({ published: v })} label="Published" hint="Visible on the Writing page" />
              <Toggle checked={p.featured} onChange={(v) => patch({ featured: v })} label="On the home page" hint="Shown in the Writing section on home (latest 5)" />
            </div>
          </Panel>
          <Panel title="Look">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Field label="Style">
                  <Select value={d.format ?? "article"} onChange={(v) => setD({ format: v })} options={[{ value: "article", label: "Article" }, { value: "carousel", label: "Carousel (big cover + serif title)" }] as const} />
                </Field>
                <Field label="Originally published on">
                  <Select value={d.source ?? "site"} onChange={(v) => setD({ source: v })} options={[{ value: "site", label: "Only this site" }, { value: "medium", label: "Medium" }, { value: "linkedin", label: "LinkedIn" }, { value: "substack", label: "Substack" }] as const} />
                </Field>
              </div>
              <ImageInput label="Cover image" value={p.cover_url} onChange={(v) => patch({ cover_url: v })} />
            </div>
          </Panel>
          <Panel title="Links elsewhere">
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Medium"><Text value={p.medium_url} onChange={(v) => patch({ medium_url: v || null })} placeholder="https://medium.com/…" /></Field>
              <Field label="LinkedIn"><Text value={p.linkedin_url} onChange={(v) => patch({ linkedin_url: v || null })} placeholder="https://linkedin.com/…" /></Field>
              <Field label="Substack"><Text value={p.substack_url} onChange={(v) => patch({ substack_url: v || null })} placeholder="https://….substack.com/…" /></Field>
            </div>
          </Panel>
          <Panel title="References (optional)">
            <ListEditor
              items={d.references}
              onChange={(v) => setD({ references: v })}
              title={(r) => r.title}
              create={() => ({ title: "", url: "https://" })}
              addLabel="Add reference"
              render={(r, set) => (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Title"><Text value={r.title} onChange={(v) => set({ title: v })} /></Field>
                  <Field label="Link"><Text value={r.url} onChange={(v) => set({ url: v })} /></Field>
                </div>
              )}
            />
          </Panel>
          {p.blocks.length === 0 && (
            <Panel title="What to remember" description="Shown under plain-text posts.">
              <StringList items={d.highlights} onChange={(v) => setD({ highlights: v })} addLabel="Add point" />
            </Panel>
          )}
        </>
      )}

      {tab === "Preview" && (
        <div className="rounded-xl border border-border/70 bg-background p-5 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">{labelize(p.category)}</div>
          <h1 className={`${d.format === "carousel" ? "font-serif text-4xl" : "text-3xl"} font-bold text-foreground leading-tight mb-6`}>{p.title || "Untitled"}</h1>
          {p.cover_url && d.format === "carousel" && <img src={p.cover_url} alt="" className="w-full max-h-[420px] object-cover rounded-xl border border-border/60 mb-8" />}
          {p.blocks.length ? <EditorialArticle blocks={p.blocks} /> : <p className="whitespace-pre-line text-foreground/90">{p.body}</p>}
        </div>
      )}

      <SaveBar dirty={dirty || !p.id} saving={saver.saving} onSave={save} onReset={p.id ? reset : undefined} />
    </EditorFrame>
  );
}

export function PostsAdmin() {
  const { data } = useAdminData();
  const [editing, setEditing] = useState<Post | null>(null);
  const categories = sectionValue(data, "settings").postCategories;
  const posts = data?.posts ?? [];

  if (editing) return <PostEditor initial={editing} categories={categories} onClose={() => setEditing(null)} />;

  return (
    <div>
      <PageTitle title="Writing" subtitle={`${posts.length} posts · newest first`} />
      <ItemList<Post>
        items={posts}
        table="blog_posts"
        filters={[...new Set([...categories, ...posts.map((p) => p.category)])]}
        meta={(p) => `${labelize(p.category)} · ${new Date(p.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
        onEdit={setEditing}
        onNew={() => setEditing(newPost(categories[0] ?? ""))}
        newLabel="New post"
        publicPath={(p) => `/blog/${p.slug}`}
      />
    </div>
  );
}
