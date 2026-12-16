import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Loader2, Lock, LogOut, Menu, X } from "lucide-react";
import { adminClient as supabase } from "@/lib/adminClient";
import { ADMIN_QUERY_KEY, useAdminData } from "@/components/admin/api";
import { NAV, type AdminView } from "@/components/admin/nav";
import { confirmLeave } from "@/components/admin/draft";
import { Overview } from "@/components/admin/Overview";
import { PostsAdmin, ProjectsAdmin } from "@/components/admin/ContentAdmin";
import { AboutAdmin, CategoriesAdmin, CvAdmin, GalleryAdmin, HomeAdmin } from "@/components/admin/SectionsAdmin";
import { Subscribers } from "@/components/admin/Subscribers";

const IDLE_MS = 15 * 60 * 1000;

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const qc = useQueryClient();

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const prevTitle = document.title;
    document.title = "Admin · Diini Kahiye";
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    // Sign out after 15 minutes without activity.
    let t: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(t);
      t = setTimeout(() => supabase.auth.signOut(), IDLE_MS);
    };
    const evs = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    evs.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      data.subscription.unsubscribe();
      meta.remove();
      document.title = prevTitle;
      clearTimeout(t);
      evs.forEach((e) => window.removeEventListener(e, reset));
      supabase.auth.signOut();
      qc.removeQueries({ queryKey: ADMIN_QUERY_KEY });
    };
  }, [qc]);

  // Never show one account's data to the next person who signs in.
  useEffect(() => {
    if (!session) qc.removeQueries({ queryKey: ADMIN_QUERY_KEY });
  }, [session, qc]);

  if (!ready) return null;
  return <div className="min-h-screen bg-background text-foreground">{session ? <AdminGate session={session} /> : <Login />}</div>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setErr("Wrong email or password");
    setBusy(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-grid">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border/70 bg-card/80 backdrop-blur shadow-xl p-7 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Admin sign in</h1>
            <p className="text-xs text-muted-foreground font-mono">root@diinikahiye</p>
          </div>
        </div>
        <label className="block">
          <span className="block text-xs font-medium text-foreground/80 mb-1.5">Email</span>
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-border bg-background/70 px-3 py-2.5 text-base sm:text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </label>
        <label className="block">
          <span className="block text-xs font-medium text-foreground/80 mb-1.5">Password</span>
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-border bg-background/70 px-3 py-2.5 text-base sm:text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </label>
        {err && <p className="text-sm text-destructive">{err}</p>}
        <button disabled={busy} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-medium hover:bg-primary/90 disabled:opacity-60">
          {busy && <Loader2 className="w-4 h-4 animate-spin" />} Sign in
        </button>
        <p className="text-[11px] text-muted-foreground text-center">You are signed out when you leave this page or after 15 idle minutes.</p>
      </form>
    </div>
  );
}

/** Only accounts with the admin role get the panel; the database enforces the same rule. */
function AdminGate({ session }: { session: Session }) {
  const [state, setState] = useState<"checking" | "ok" | "denied">("checking");
  useEffect(() => {
    let live = true;
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .eq("role", "admin")
      .maybeSingle()
      .then(({ data, error }) => {
        if (live) setState(!error && data ? "ok" : "denied");
      });
    return () => {
      live = false;
    };
  }, [session.user.id]);

  if (state === "checking") return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>;
  if (state === "denied")
    return (
      <div className="min-h-screen flex items-center justify-center px-6 text-center">
        <div className="space-y-4">
          <h1 className="text-lg font-semibold">This account is not an admin</h1>
          <button onClick={() => supabase.auth.signOut()} className="text-sm text-primary hover:underline">Sign out</button>
        </div>
      </div>
    );
  return <Shell email={session.user.email ?? ""} />;
}

function Shell({ email }: { email: string }) {
  const [view, setView] = useState<AdminView>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const { data } = useAdminData();

  const go = (v: AdminView) => {
    if (v === view) return setMenuOpen(false);
    if (!confirmLeave()) return;
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const nav = (
    <nav className="flex flex-col gap-5">
      {NAV.map((g) => (
        <div key={g.group || "main"}>
          {g.group && <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">{g.group}</div>}
          <ul className="space-y-0.5">
            {g.items.map((it) => {
              const active = it.id === view;
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => go(it.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${active ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"}`}
                  >
                    <it.icon className="w-4 h-4" />
                    {it.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const footer = (
    <div className="space-y-1 border-t border-border/60 pt-4">
      <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60">
        <ExternalLink className="w-4 h-4" /> View site
      </a>
      <button type="button" onClick={() => confirmLeave() && supabase.auth.signOut()} className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10">
        <LogOut className="w-4 h-4" /> Sign out
      </button>
      <div className="px-3 pt-1 text-[11px] text-muted-foreground/70 truncate" title={email}>{email}</div>
    </div>
  );

  const brand = (
    <div className="flex items-center gap-2.5 px-3">
      <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">D</div>
      <div className="leading-tight">
        <div className="text-sm font-semibold">Portfolio admin</div>
        <div className="text-[10px] font-mono text-muted-foreground">diinikahiye.online</div>
      </div>
    </div>
  );

  const banner =
    data && view !== "overview" && (data.needsMigration || !data.imported) ? (
      <button type="button" onClick={() => go("overview")} className="mb-6 w-full text-left rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm text-foreground">
        {data.needsMigration
          ? "The database needs one update before changes can be saved. Open Overview for the steps →"
          : "Your built-in projects and posts are not in the database yet. Open Overview to copy them in →"}
      </button>
    ) : null;

  return (
    <div className="lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-border/70 bg-card/40 p-4 gap-6">
        {brand}
        <div className="flex-1 overflow-y-auto">{nav}</div>
        {footer}
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-border/70 bg-background/90 backdrop-blur px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        {brand}
        <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)} className="p-2 rounded-lg hover:bg-muted">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[78%] max-w-xs bg-background border-l border-border p-4 flex flex-col gap-6 overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))]">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold px-3">Menu</span>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="p-2 rounded-lg hover:bg-muted">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1">{nav}</div>
            {footer}
          </div>
        </div>
      )}

      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-6">
          {banner}
          {view === "overview" && <Overview go={go} />}
          {view === "projects" && <ProjectsAdmin />}
          {view === "posts" && <PostsAdmin />}
          {view === "cv" && <CvAdmin />}
          {view === "about" && <AboutAdmin />}
          {view === "home" && <HomeAdmin />}
          {view === "gallery" && <GalleryAdmin />}
          {view === "categories" && <CategoriesAdmin />}
          {view === "subscribers" && <Subscribers />}
        </div>
      </main>
    </div>
  );
}
