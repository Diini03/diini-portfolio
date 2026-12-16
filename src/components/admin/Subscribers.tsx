import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { useAdminData } from "./api";
import { Btn, PageTitle, Panel } from "./ui";

export function Subscribers() {
  const { data } = useAdminData();
  const subs = useMemo(() => data?.subscribers ?? [], [data]);
  const [q, setQ] = useState("");

  const r = useMemo(() => {
    const active = subs.filter((s) => s.subscribed).length;
    const sources: Record<string, number> = {};
    subs.forEach((s) => {
      const k = s.source || "unknown";
      sources[k] = (sources[k] || 0) + 1;
    });
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (29 - i));
      const n = subs.filter((s) => new Date(s.created_at).toDateString() === d.toDateString()).length;
      return { d, n };
    });
    return { active, unsub: subs.length - active, sources, days, max: Math.max(1, ...days.map((x) => x.n)) };
  }, [subs]);

  const filtered = subs.filter((s) => s.email.toLowerCase().includes(q.toLowerCase()));

  const exportCsv = () => {
    const rows = [["email", "source", "status", "subscribed_at"], ...subs.map((s) => [s.email, s.source ?? "", s.subscribed ? "active" : "unsubscribed", s.created_at])];
    const blob = new Blob([rows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "subscribers.csv";
    a.click();
  };

  return (
    <div>
      <PageTitle
        title="Subscribers"
        subtitle={`${r.active} active · ${r.unsub} unsubscribed`}
        actions={
          <Btn variant="outline" onClick={exportCsv} disabled={!subs.length}>
            <Download className="w-4 h-4" /> Export CSV
          </Btn>
        }
      />
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Panel title="Sign-ups · last 30 days">
              <div className="flex items-end gap-1 h-28">
                {r.days.map(({ d, n }) => (
                  <div key={d.toISOString()} className="flex-1 h-full flex flex-col justify-end" title={`${d.toDateString()}: ${n}`}>
                    <div className="w-full rounded-sm bg-primary/70" style={{ height: `${(n / r.max) * 100}%`, minHeight: 2 }} />
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <Panel title="Where they signed up">
            <ul className="space-y-1.5 text-sm">
              {Object.entries(r.sources)
                .sort((a, b) => b[1] - a[1])
                .map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="tabular-nums">{v}</span>
                  </li>
                ))}
              {!subs.length && <li className="text-muted-foreground">—</li>}
            </ul>
          </Panel>
        </div>

        <div className="rounded-xl border border-border/70 bg-card/60 shadow-sm">
          <div className="p-3 border-b border-border/60">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search email…" className="w-full rounded-lg border border-border bg-background/70 pl-9 pr-3 py-2 text-[15px] sm:text-sm outline-none focus:border-primary" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr>
                  <th className="text-left font-medium p-3">Email</th>
                  <th className="text-left font-medium p-3">Source</th>
                  <th className="text-left font-medium p-3">Status</th>
                  <th className="text-right font-medium p-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t border-border/40">
                    <td className="p-3 break-all">{s.email}</td>
                    <td className="p-3 text-muted-foreground">{s.source ?? "—"}</td>
                    <td className="p-3">{s.subscribed ? <span className="text-green-600 dark:text-green-400">Active</span> : <span className="text-muted-foreground">Left</span>}</td>
                    <td className="p-3 text-right text-muted-foreground whitespace-nowrap">{new Date(s.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
                {!filtered.length && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-muted-foreground">No subscribers found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
