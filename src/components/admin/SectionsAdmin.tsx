import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { saveSection, sectionValue, useAdminData, useRefresh } from "./api";
import { useDraft } from "./draft";
import { Area, Field, FileInput, ImageInput, ListEditor, PageTitle, Panel, SaveBar, Select, StringList, Tags, Text, formatHint } from "./ui";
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
  const s = useSection("cv");
  const cv = s.draft;
  return (
    <div>
      <PageTitle title="CV & Experience" subtitle="Everything on the /cv page, plus the PDF people download." actions={<ViewLink to="/cv" />} />
      <div className="space-y-6">
        <Panel title="Header">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name"><Text value={cv.name} onChange={(v) => s.patch({ name: v })} /></Field>
            <Field label="Headline"><Text value={cv.title} onChange={(v) => s.patch({ title: v })} /></Field>
            <Field label="Location"><Text value={cv.location} onChange={(v) => s.patch({ location: v })} /></Field>
            <Field label="Email"><Text value={cv.email} onChange={(v) => s.patch({ email: v })} /></Field>
            <Field label="Phone"><Text value={cv.phone} onChange={(v) => s.patch({ phone: v })} /></Field>
          </div>
          <FileInput
            label="CV file (PDF)"
            accept="application/pdf"
            value={cv.resumeUrl}
            onChange={(v) => s.patch({ resumeUrl: v })}
            emptyText="Using the PDF built into the site. Upload a new one to replace it everywhere."
          />
          <div>
            <span className="block text-xs font-medium text-foreground/80 mb-1.5">Links</span>
            <ListEditor
              items={cv.links}
              onChange={(v) => s.patch({ links: v })}
              title={(l) => l.label}
              create={() => ({ label: "", href: "https://" })}
              addLabel="Add link"
              render={(l, set) => (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Label"><Text value={l.label} onChange={(v) => set({ label: v })} /></Field>
                  <Field label="URL"><Text value={l.href} onChange={(v) => set({ href: v })} /></Field>
                </div>
              )}
            />
          </div>
        </Panel>

        <Panel title="Professional summary">
          <Area rows={6} value={cv.summary} onChange={(v) => s.patch({ summary: v })} />
        </Panel>

        <Panel title="Experience" description="Newest first. Each job has its own bullet points.">
          <ListEditor
            items={cv.experience}
            onChange={(v) => s.patch({ experience: v })}
            title={(j) => [j.role, j.company].filter(Boolean).join(" · ")}
            create={() => ({ role: "", company: "", start: "", end: "Present", bullets: [""] })}
            addLabel="Add job"
            render={(j, set) => (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Role"><Text value={j.role} onChange={(v) => set({ role: v })} /></Field>
                  <Field label="Organization"><Text value={j.company} onChange={(v) => set({ company: v })} /></Field>
                  <Field label="Start" hint="e.g. Jun 2025"><Text value={j.start} onChange={(v) => set({ start: v })} /></Field>
                  <Field label="End" hint="e.g. Present"><Text value={j.end} onChange={(v) => set({ end: v })} /></Field>
                </div>
                <Field label="What you did"><StringList multiline items={j.bullets} onChange={(v) => set({ bullets: v })} addLabel="Add bullet" /></Field>
              </>
            )}
          />
        </Panel>

        <Panel title="Skills">
          <ListEditor
            items={cv.skills}
            onChange={(v) => s.patch({ skills: v })}
            title={(g) => `${g.label} (${g.items.length})`}
            create={() => ({ label: "", items: [] })}
            addLabel="Add skill group"
            render={(g, set) => (
              <>
                <Field label="Group name"><Text value={g.label} onChange={(v) => set({ label: v })} /></Field>
                <Field label="Skills"><Tags value={g.items} onChange={(v) => set({ items: v })} /></Field>
              </>
            )}
          />
        </Panel>

        <Panel title="Selected projects (on the CV)">
          <ListEditor
            items={cv.projects}
            onChange={(v) => s.patch({ projects: v })}
            title={(p) => p.name}
            create={() => ({ name: "", stack: "", bullets: [""] })}
            addLabel="Add project"
            render={(p, set) => (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name"><Text value={p.name} onChange={(v) => set({ name: v })} /></Field>
                  <Field label="Stack" hint="e.g. Power BI · DAX"><Text value={p.stack} onChange={(v) => set({ stack: v })} /></Field>
                </div>
                <Field label="Bullets"><StringList multiline items={p.bullets} onChange={(v) => set({ bullets: v })} addLabel="Add bullet" /></Field>
              </>
            )}
          />
        </Panel>

        <Panel title="Education">
          <ListEditor
            items={cv.education}
            onChange={(v) => s.patch({ education: v })}
            title={(e) => [e.degree, e.school].filter(Boolean).join(" · ")}
            create={() => ({ degree: "", school: "", start: "", end: "" })}
            addLabel="Add education"
            render={(e, set) => (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Degree"><Text value={e.degree} onChange={(v) => set({ degree: v })} /></Field>
                  <Field label="School"><Text value={e.school} onChange={(v) => set({ school: v })} /></Field>
                  <Field label="Start"><Text value={e.start} onChange={(v) => set({ start: v })} /></Field>
                  <Field label="End"><Text value={e.end} onChange={(v) => set({ end: v })} /></Field>
                </div>
                <Field label="Notes"><Area rows={2} value={e.notes} onChange={(v) => set({ notes: v })} /></Field>
              </>
            )}
          />
        </Panel>

        <Panel title="Certifications (on the CV)">
          <ListEditor
            items={cv.certifications}
            onChange={(v) => s.patch({ certifications: v })}
            title={(c) => c.title}
            create={() => ({ title: "" })}
            addLabel="Add certification"
            render={(c, set) => (
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Title"><Text value={c.title} onChange={(v) => set({ title: v })} /></Field>
                <Field label="Link (optional)"><Text value={c.url} onChange={(v) => set({ url: v || undefined })} /></Field>
              </div>
            )}
          />
        </Panel>

        <Panel title="Professional development">
          <ListEditor
            items={cv.professionalDevelopment}
            onChange={(v) => s.patch({ professionalDevelopment: v })}
            title={(p) => p.title}
            create={() => ({ title: "", body: "" })}
            addLabel="Add item"
            render={(p, set) => (
              <>
                <Field label="Title"><Text value={p.title} onChange={(v) => set({ title: v })} /></Field>
                <Field label="Description"><Area rows={3} value={p.body} onChange={(v) => set({ body: v })} /></Field>
              </>
            )}
          />
        </Panel>

        <div className="grid lg:grid-cols-2 gap-6">
          <Panel title="Languages">
            <ListEditor
              items={cv.languages}
              onChange={(v) => s.patch({ languages: v })}
              title={(l) => `${l.name} — ${l.level}`}
              create={() => ({ name: "", level: "" })}
              addLabel="Add language"
              render={(l, set) => (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Language"><Text value={l.name} onChange={(v) => set({ name: v })} /></Field>
                  <Field label="Level"><Text value={l.level} onChange={(v) => set({ level: v })} /></Field>
                </div>
              )}
            />
          </Panel>
          <Panel title="References">
            <ListEditor
              items={cv.references}
              onChange={(v) => s.patch({ references: v })}
              title={(r) => r.name}
              create={() => ({ name: "", title: "", org: "" })}
              addLabel="Add reference"
              render={(r, set) => (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name"><Text value={r.name} onChange={(v) => set({ name: v })} /></Field>
                  <Field label="Job title"><Text value={r.title} onChange={(v) => set({ title: v })} /></Field>
                  <Field label="Organization"><Text value={r.org} onChange={(v) => set({ org: v })} /></Field>
                  <Field label="Phone"><Text value={r.phone} onChange={(v) => set({ phone: v })} /></Field>
                  <Field label="Email"><Text value={r.email} onChange={(v) => set({ email: v })} /></Field>
                </div>
              )}
            />
          </Panel>
        </div>
      </div>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onReset={s.reset} />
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
