import { useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, Check, Copy, DatabaseZap, Download, Eye, FileText, FolderKanban, Loader2, MousePointerClick, PenSquare, Users } from "lucide-react";
import { toast } from "sonner";
import { LOVABLE_PROMPT, importBuiltInContent, useAdminData, useRefresh, type AdminData } from "./api";
import { Btn, PageTitle, Panel } from "./ui";
import type { AdminView } from "./nav";

function Stat({ icon: Icon, label, value, sub }: { icon: typeof Eye; label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <Icon className="w-4 h-4 text-primary/70" />
      </div>
      <div className="text-2xl font-semibold text-foreground mt-2 tabular-nums">{value}</div>
      {sub && <div className="text-[11px] text-muted-foreground mt-0.5">{sub}</div>}
    </div>
  );
}

export function MigrationBanner() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-3 min-w-0">
          <div>
            <h2 className="text-sm font-semibold text-foreground">One database update is needed</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Lovable Cloud only lets Lovable change the database. Open your project in Lovable, paste this message into the chat, and let it run.
              Then reload this page.
            </p>
          </div>
          <pre className="whitespace-pre-wrap break-words rounded-lg border border-border bg-background/80 p-3 text-xs font-mono text-foreground/90">{LOVABLE_PROMPT}</pre>
          <Btn
            variant="outline"
            onClick={async () => {
              await navigator.clipboard.writeText(LOVABLE_PROMPT);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy message"}
          </Btn>
        </div>
      </div>
    </div>
  );
}

function ImportCard({ data }: { data: AdminData }) {
  const refresh = useRefresh();
  const [busy, setBusy] = useState(false);
  return (
    <div className="rounded-xl border border-primary/40 bg-primary/5 p-5">
      <div className="flex items-start gap-3">
        <DatabaseZap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Bring your whole site into the admin</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Your current projects, posts, CV, About, Home and Gallery are still written into the site's code. Copy them into the database once, and
              from then on you can edit, hide, reorder or delete every one of them here. Nothing on the site changes visually.
            </p>
          </div>
          <Btn
            variant="primary"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                const r = await importBuiltInContent(data);
                await refresh();
                toast.success(`Done — ${r.projects} projects and ${r.posts} posts copied. Everything is editable now.`);
              } catch (e) {
                toast.error((e as Error).message);
              }
              setBusy(false);
            }}
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} Copy my site content into the database
          </Btn>
        </div>
      </div>
    </div>
  );
}

export function Overview({ go }: { go: (v: AdminView) => void }) {
  const { data, isLoading } = useAdminData();
  const s = useMemo(() => {
    const subs = data?.subscribers ?? [];
    const week = Date.now() - 7 * 864e5;
    return {
      active: subs.filter((x) => x.subscribed).length,
      newWeek: subs.filter((x) => new Date(x.created_at).getTime() > week).length,
    };
  }, [data]);

  if (isLoading || !data) return <div className="flex justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>;
  const liveProjects = data.projects.filter((p) => p.published).length;
  const livePosts = data.posts.filter((p) => p.published).length;
  const latestPosts = data.posts.slice(0, 4);

  return (
    <div>
      <PageTitle title="Overview" subtitle="Everything on diinikahiye.online, in one place." />
      <div className="space-y-6">
        {data.needsMigration ? <MigrationBanner /> : !data.imported && <ImportCard data={data} />}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Stat icon={Eye} label="Page views" value={data.stats?.total_views.toLocaleString() ?? "—"} />
          <Stat icon={MousePointerClick} label="Clicks" value={data.stats?.total_clicks.toLocaleString() ?? "—"} />
          <Stat icon={Users} label="Subscribers" value={s.active} sub={`+${s.newWeek} this week`} />
          <Stat icon={FolderKanban} label="Projects / posts" value={`${liveProjects} / ${livePosts}`} sub="live on the site" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <Panel title="Quick actions">
            <div className="grid gap-2">
              {[
                { label: "Add a project", icon: FolderKanban, view: "projects" as const },
                { label: "Write a post", icon: PenSquare, view: "posts" as const },
                { label: "Update my CV", icon: FileText, view: "cv" as const },
                { label: "Export subscribers", icon: Download, view: "subscribers" as const },
              ].map((a) => (
                <button key={a.label} type="button" onClick={() => go(a.view)} className="group flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2.5 text-sm text-foreground hover:border-primary/50 hover:bg-primary/5 text-left">
                  <a.icon className="w-4 h-4 text-primary" />
                  <span className="flex-1">{a.label}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </Panel>
          <Panel title="Latest writing" actions={<Btn variant="ghost" className="!text-xs" onClick={() => go("posts")}>All posts</Btn>}>
            <ul className="space-y-3">
              {latestPosts.map((p) => (
                <li key={p.id} className="text-sm">
                  <div className="text-foreground line-clamp-1">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.published ? "Live" : "Hidden"} · {p.published_at}</div>
                </li>
              ))}
              {!latestPosts.length && <li className="text-sm text-muted-foreground">No posts in the database yet.</li>}
            </ul>
          </Panel>
          <Panel title="Projects by category" actions={<Btn variant="ghost" className="!text-xs" onClick={() => go("projects")}>All projects</Btn>}>
            <ul className="space-y-2 text-sm">
              {Object.entries(
                data.projects.reduce<Record<string, number>>((acc, p) => ((acc[p.category] = (acc[p.category] ?? 0) + 1), acc), {}),
              ).map(([k, v]) => (
                <li key={k} className="flex justify-between gap-3">
                  <span className="text-muted-foreground truncate">{k}</span>
                  <span className="tabular-nums">{v}</span>
                </li>
              ))}
              {!data.projects.length && <li className="text-muted-foreground">No projects in the database yet.</li>}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
