import { useEffect, useRef, useState } from "react";
import { Copy, ExternalLink, FileText, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { STORAGE_PROMPT, cvFileName, isStoragePublic, saveSection, sectionValue, uploadCv, useAdminData, useRefresh } from "./api";
import { useDraft } from "./draft";
import { Area, Btn, Field, ImageInput, ListEditor, PageTitle, Panel, SaveBar, Select, StringList, Tags, Text, formatHint } from "./ui";
import { STAT_COLORS, STAT_ICONS, type SectionKey, type SiteContent } from "@/content/types";
import { slugify } from "@/content/helpers";

function useSection<K extends SectionKey>(key: K) {
  const { data } = useAdminData();
  const source = sectionValue(data, key);
  const d = useDraft<SiteContent[K]>(source);
  const refresh = useRefresh();
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try {
      await saveSection(key, d.draft);
      await refresh();
      toast.success("Saved — the live site is updated");
    } catch (e) {
      toast.error((e as Error).message);
    }
    setSaving(false);
  };
  return { ...d, saving, save };
}

const ViewLink = ({ to }: { to: string }) => (
  <a href={to} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:border-primary/50">
    <ExternalLink className="w-4 h-4" /> View page
  </a>
);

/* ------------------------------------------------------------------ */
/* CV                                                                  */
/* ------------------------------------------------------------------ */

export function CvAdmin() {
  const { data } = useAdminData();
  const refresh = useRefresh();
  const current = sectionValue(data, "cv").resumeUrl || "";
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [needsStorage, setNeedsStorage] = useState(false);
  useEffect(() => {
    isStoragePublic().then((ok) => setNeedsStorage(!ok));
  }, []);
  const fileRef = useRef<HTMLInputElement>(null);

  const site = typeof window !== "undefined" ? window.location.origin : "";
  const fullLink = (path: string) => (path.startsWith("/") ? `${site}${path}` : path);
  const liveLink = current ? fullLink(current) : `${site}/resume.pdf`;
  const nextName = cvFileName(name || file?.name || "");

  const publish = async (resumeUrl: string) => {
    await saveSection("cv", { resumeUrl });
    await refresh();
  };

  const upload = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const path = await uploadCv(file, nextName);
      await publish(path);
      setFile(null);
      setName("");
      toast.success(`CV is live at ${fullLink(path)}`);
    } catch (e) {
      toast.error(`Upload failed: ${(e as Error).message}`);
    }
    setBusy(false);
  };

  const useBuiltIn = async () => {
    setBusy(true);
    try {
      await publish("");
      toast.success("Using the built-in resume.pdf again");
    } catch (e) {
      toast.error((e as Error).message);
    }
    setBusy(false);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => toast.success("Copied"));
  };

  return (
    <div>
      <PageTitle title="CV (PDF)" subtitle="The file people get when they click the CV / Resume buttons on your site." />
      <div className="space-y-6">
        {needsStorage && (
          <Panel title="One-time setup needed" description="File storage is private right now, so an uploaded CV couldn't open for visitors. Paste this into the Lovable chat once, wait for it to finish, then reload this page.">
            <div className="rounded-lg border border-border/70 bg-background/40 p-3 text-sm">{STORAGE_PROMPT}</div>
            <Btn variant="outline" onClick={() => copy(STORAGE_PROMPT)} className="mt-3"><Copy className="w-4 h-4" /> Copy message</Btn>
          </Panel>
        )}
        <Panel title="Live CV" description="Every CV button on the site opens this link.">
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border/70 bg-background/40 p-3">
            <FileText className="w-5 h-5 text-primary shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium break-all">{liveLink}</div>
              <div className="text-xs text-muted-foreground">{current ? "Uploaded from the admin" : "Built-in file that ships with the site"}</div>
            </div>
            <Btn variant="outline" onClick={() => copy(liveLink)} className="!py-1.5 !text-xs"><Copy className="w-3.5 h-3.5" /> Copy</Btn>
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-primary hover:border-primary/50">
              <ExternalLink className="w-3.5 h-3.5" /> Open
            </a>
            {current && (
              <Btn variant="ghost" disabled={busy} onClick={useBuiltIn} className="!py-1.5 !text-xs hover:!text-destructive">Use built-in file</Btn>
            )}
          </div>
        </Panel>

        <Panel title="Upload a new CV" description="Pick a PDF, check the link name, then publish. Uploading with the same name replaces the old file, so the link stays the same.">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Btn variant="outline" disabled={busy} onClick={() => fileRef.current?.click()}>
                <Upload className="w-4 h-4" /> {file ? "Choose another PDF" : "Choose PDF"}
              </Btn>
              {file && <span className="text-sm text-muted-foreground break-all">{file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB</span>}
              <input
                ref={fileRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (!f) return;
                  if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") {
                    toast.error("Please choose a PDF file");
                    return;
                  }
                  setFile(f);
                  setName(cvFileName(f.name));
                }}
              />
            </div>
            {file && (
              <>
                <Field label="Link name" hint="Letters, numbers and dashes. .pdf is added for you.">
                  <Text value={name} onChange={setName} placeholder="Diini-Kahiye-CV.pdf" />
                </Field>
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-3 py-2 text-sm">
                  People will open: <span className="font-medium text-primary break-all">{site}/{nextName}</span>
                </div>
                <Btn variant="primary" disabled={busy || needsStorage} onClick={upload}>
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />} Upload &amp; publish
                </Btn>
              </>
            )}
          </div>
        </Panel>

      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function AboutAdmin() {
  const s = useSection("about");
  const a = s.draft;
  return (
    <div>
      <PageTitle title="About page" subtitle="Your story, photo, skills and certificates." actions={<ViewLink to="/about" />} />
      <div className="space-y-6">
        <Panel title="Bio" description="One box per paragraph.">
          <StringList multiline items={a.bio} onChange={(v) => s.patch({ bio: v })} addLabel="Add paragraph" />
          <p className="text-[11px] text-muted-foreground">{formatHint}</p>
        </Panel>
        <Panel title="Photo & links">
          <div className="grid sm:grid-cols-2 gap-6">
            <ImageInput label="Portrait" aspect="aspect-[4/5]" value={a.photo} onChange={(v) => s.patch({ photo: v ?? "" })} />
            <Field label="Linktree (or any links page)"><Text value={a.linktreeUrl} onChange={(v) => s.patch({ linktreeUrl: v })} /></Field>
          </div>
        </Panel>
        <Panel title="Skills & technologies">
          <ListEditor
            items={a.skills}
            onChange={(v) => s.patch({ skills: v })}
            title={(g) => `${g.name} (${g.skills.length})`}
            create={() => ({ name: "", skills: [] })}
            addLabel="Add group"
            render={(g, set) => (
              <>
                <Field label="Group"><Text value={g.name} onChange={(v) => set({ name: v })} /></Field>
                <Field label="Skills"><Tags value={g.skills} onChange={(v) => set({ skills: v })} /></Field>
              </>
            )}
          />
        </Panel>
        <Panel title="Certifications" description="Shown as cards. Without a link the card shows “Soon”.">
          <ListEditor
            items={a.certifications}
            onChange={(v) => s.patch({ certifications: v })}
            title={(c) => `${c.name} — ${c.provider}`}
            create={() => ({ name: "", provider: "", year: String(new Date().getFullYear()), logo: "", url: null })}
            addLabel="Add certification"
            render={(c, set) => (
              <div className="grid sm:grid-cols-[1fr_200px] gap-6">
                <div className="space-y-4">
                  <Field label="Name"><Text value={c.name} onChange={(v) => set({ name: v })} /></Field>
                  <Field label="Provider"><Text value={c.provider} onChange={(v) => set({ provider: v })} /></Field>
                  <Field label="Year"><Text value={c.year} onChange={(v) => set({ year: v })} /></Field>
                  <Field label="Certificate link"><Text value={c.url} onChange={(v) => set({ url: v || null })} placeholder="https://" /></Field>
                </div>
                <ImageInput label="Logo" aspect="aspect-square" value={c.logo} onChange={(v) => set({ logo: v ?? "" })} />
              </div>
            )}
          />
        </Panel>
      </div>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onReset={s.reset} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export function HomeAdmin() {
  const s = useSection("home");
  const h = s.draft;
  const { data } = useAdminData();
  const categories = sectionValue(data, "settings").projectCategories;
  return (
    <div>
      <PageTitle title="Home page" subtitle="Intro, numbers, project tabs and your trajectory." actions={<ViewLink to="/" />} />
      <div className="space-y-6">
        <Panel title="Intro">
          <Field label="Name in the headline"><Text value={h.heroName} onChange={(v) => s.patch({ heroName: v })} /></Field>
          <Field label="Intro paragraphs" hint={formatHint}>
            <StringList multiline items={h.heroParagraphs} onChange={(v) => s.patch({ heroParagraphs: v })} addLabel="Add paragraph" />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="GitHub link"><Text value={h.githubUrl} onChange={(v) => s.patch({ githubUrl: v })} /></Field>
            <Field label="LinkedIn link"><Text value={h.linkedinUrl} onChange={(v) => s.patch({ linkedinUrl: v })} /></Field>
          </div>
        </Panel>

        <Panel title="Selected Work tabs" description="“Featured” always comes first. Choose which projects appear in each tab from the project editor (Home section).">
          <ListEditor
            items={h.projectTabs}
            onChange={(v) => s.patch({ projectTabs: v })}
            title={(t) => `${t.label} → ${t.category}`}
            create={() => ({ label: "", category: categories[0] ?? "" })}
            addLabel="Add tab"
            render={(t, set) => (
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Tab label"><Text value={t.label} onChange={(v) => set({ label: v })} /></Field>
                <Field label="Shows projects in category">
                  <Select value={t.category} onChange={(v) => set({ category: v })} options={categories.includes(t.category) ? categories : [t.category, ...categories]} />
                </Field>
              </div>
            )}
          />
        </Panel>

        <Panel title="Quick stats" description="The small number tiles (stats.json).">
          <ListEditor
            items={h.stats}
            onChange={(v) => s.patch({ stats: v })}
            title={(st) => `${st.value} ${st.label}`}
            create={() => ({ icon: "star" as const, value: "", label: "", color: "primary" as const })}
            addLabel="Add stat"
            render={(st, set) => (
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Value"><Text value={st.value} onChange={(v) => set({ value: v })} /></Field>
                <Field label="Label"><Text value={st.label} onChange={(v) => set({ label: v })} /></Field>
                <Field label="Icon"><Select value={st.icon} onChange={(v) => set({ icon: v })} options={STAT_ICONS} /></Field>
                <Field label="Color"><Select value={st.color} onChange={(v) => set({ color: v })} options={STAT_COLORS} /></Field>
              </div>
            )}
          />
        </Panel>

        <Panel title="Trajectory" description="The timeline on the home page.">
          <ListEditor
            items={h.trajectory}
            onChange={(v) => s.patch({ trajectory: v })}
            title={(t) => `${t.role} · ${t.org}`}
            create={() => ({ kind: "experience" as const, role: "", org: "", date: "", note: "" })}
            addLabel="Add step"
            render={(t, set) => (
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Title"><Text value={t.role} onChange={(v) => set({ role: v })} /></Field>
                <Field label="Organization"><Text value={t.org} onChange={(v) => set({ org: v })} /></Field>
                <Field label="Dates"><Text value={t.date} onChange={(v) => set({ date: v })} placeholder="2024 — Present" /></Field>
                <Field label="Type"><Select value={t.kind} onChange={(v) => set({ kind: v })} options={["experience", "education", "learning"] as const} /></Field>
                <Field label="Note" className="sm:col-span-2"><Area rows={2} value={t.note} onChange={(v) => set({ note: v })} /></Field>
              </div>
            )}
          />
        </Panel>
      </div>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onReset={s.reset} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export function GalleryAdmin() {
  const s = useSection("gallery");
  const g = s.draft;
  const item = (title: string) => ({ id: `${slugify(title || "item")}-${Date.now().toString(36)}`, title, image: "" });
  return (
    <div>
      <PageTitle title="Gallery" subtitle="Dashboards and personal photos on the /dashboards page." actions={<ViewLink to="/dashboards" />} />
      <div className="space-y-6">
        <Panel title="Intro">
          <Field label="Text under the title"><Area rows={3} value={g.intro} onChange={(v) => s.patch({ intro: v })} /></Field>
          <Field label="Tool badges"><Tags value={g.tools} onChange={(v) => s.patch({ tools: v })} /></Field>
        </Panel>
        <Panel title="Dashboards">
          <ListEditor
            items={g.dashboards}
            onChange={(v) => s.patch({ dashboards: v })}
            title={(d) => d.title}
            create={() => item("")}
            addLabel="Add dashboard"
            render={(d, set) => (
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Title"><Text value={d.title} onChange={(v) => set({ title: v })} /></Field>
                <ImageInput value={d.image} onChange={(v) => set({ image: v ?? "" })} />
              </div>
            )}
          />
        </Panel>
        <Panel title="Personal photos">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Section title"><Text value={g.photosTitle} onChange={(v) => s.patch({ photosTitle: v })} /></Field>
            <Field label="Section text"><Text value={g.photosIntro} onChange={(v) => s.patch({ photosIntro: v })} /></Field>
          </div>
          <ListEditor
            items={g.photos}
            onChange={(v) => s.patch({ photos: v })}
            title={(d) => d.title}
            create={() => item("")}
            addLabel="Add photo"
            render={(d, set) => (
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Caption"><Text value={d.title} onChange={(v) => set({ title: v })} /></Field>
                <ImageInput value={d.image} aspect="aspect-[4/5]" onChange={(v) => set({ image: v ?? "" })} />
              </div>
            )}
          />
        </Panel>
      </div>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onReset={s.reset} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export function CategoriesAdmin() {
  const s = useSection("settings");
  const st = s.draft;
  return (
    <div>
      <PageTitle title="Categories" subtitle="Groups used on the Projects page and filters on the Writing page." />
      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="Project categories" description="The Projects page shows groups in this order.">
          <StringList items={st.projectCategories} onChange={(v) => s.patch({ projectCategories: v })} addLabel="Add category" />
        </Panel>
        <Panel title="Writing categories" description="Lower-case words joined by dashes, e.g. data-analysis.">
          <StringList items={st.postCategories} onChange={(v) => s.patch({ postCategories: v })} addLabel="Add category" />
        </Panel>
      </div>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onReset={s.reset} />
    </div>
  );
}
