import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Copy, FileText, ImagePlus, Link2, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { uploadFile } from "./api";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function PageTitle({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, description, children, actions }: { title?: string; description?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-xl border border-border/70 bg-card/60 shadow-sm">
      {(title || actions) && (
        <div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5">
          <div>
            {title && <h2 className="text-sm font-semibold text-foreground">{title}</h2>}
            {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="p-5 space-y-4">{children}</div>
    </section>
  );
}

export function Btn({
  children,
  onClick,
  variant = "ghost",
  type = "button",
  disabled,
  title,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
  title?: string;
  className?: string;
}) {
  const styles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/20",
    outline: "border border-border bg-background/60 text-foreground hover:border-primary/50 hover:text-primary",
    ghost: "text-muted-foreground hover:text-foreground hover:bg-muted/60",
    danger: "text-destructive border border-destructive/40 hover:bg-destructive/10",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function IconBtn({ children, onClick, title, danger }: { children: ReactNode; onClick: () => void; title: string; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className={`p-2 rounded-md transition-colors ${danger ? "text-muted-foreground hover:text-destructive hover:bg-destructive/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"}`}
    >
      {children}
    </button>
  );
}

export function Badge({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "live" | "draft" | "star" }) {
  const t = {
    muted: "border-border/70 text-muted-foreground",
    live: "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400",
    draft: "border-border bg-muted/50 text-muted-foreground",
    star: "border-primary/40 bg-primary/10 text-primary",
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${t}`}>{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Fields                                                              */
/* ------------------------------------------------------------------ */

const inputCls =
  "w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-[15px] sm:text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Field({ label, hint, children, className = "" }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-medium text-foreground/80 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-muted-foreground mt-1">{hint}</span>}
    </label>
  );
}

export function Text({
  value,
  onChange,
  placeholder,
  type = "text",
  mono,
}: {
  value: string | undefined | null;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  mono?: boolean;
}) {
  return (
    <input
      type={type}
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} ${mono ? "font-mono" : ""}`}
    />
  );
}

export function Area({
  value,
  onChange,
  rows = 4,
  placeholder,
  mono,
}: {
  value: string | undefined | null;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <textarea
      rows={rows}
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} leading-relaxed resize-y ${mono ? "font-mono text-[13px] sm:text-xs" : ""}`}
    />
  );
}

export function Select<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly (T | { value: T; label: string })[];
}) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value as T)} className={`${inputCls} appearance-none pr-9`}>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
    </div>
  );
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-start gap-3 text-left rounded-lg border border-border/70 bg-background/40 px-3 py-2.5 hover:border-primary/40 transition-colors w-full"
    >
      <span className={`mt-0.5 relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-primary" : "bg-muted-foreground/30"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-4" : "translate-x-0.5"}`} />
      </span>
      <span>
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {hint && <span className="block text-xs text-muted-foreground mt-0.5">{hint}</span>}
      </span>
    </button>
  );
}

/** A list of short words (tags, tools) edited as removable chips. */
export function Tags({ value, onChange, placeholder = "Type and press Enter" }: { value: string[] | undefined; onChange: (v: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState("");
  const items = value ?? [];
  const add = () => {
    const parts = draft.split(",").map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return;
    onChange([...items, ...parts.filter((p) => !items.includes(p))]);
    setDraft("");
  };
  return (
    <div className={`${inputCls} flex flex-wrap items-center gap-1.5 min-h-[42px] py-1.5`}>
      {items.map((t, i) => (
        <span key={`${t}-${i}`} className="inline-flex items-center gap-1 rounded-md bg-primary/10 text-primary px-2 py-0.5 text-xs">
          {t}
          <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(items.filter((_, j) => j !== i))} className="hover:text-destructive">
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (e.key === "Backspace" && !draft && items.length) {
            onChange(items.slice(0, -1));
          }
        }}
        onBlur={add}
        placeholder={items.length ? "" : placeholder}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-[15px] sm:text-sm py-0.5"
      />
    </div>
  );
}

/** Image: preview, upload, paste a link, or remove. */
export function ImageInput({ value, onChange, label = "Image", aspect = "aspect-video" }: { value: string | null | undefined; onChange: (v: string | null) => void; label?: string; aspect?: string }) {
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const pick = async (f: File | undefined) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast.error("Please choose an image file");
    setBusy(true);
    try {
      onChange(await uploadFile(f, "images"));
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(`Upload failed: ${(e as Error).message}`);
    }
    setBusy(false);
  };
  return (
    <div>
      <span className="block text-xs font-medium text-foreground/80 mb-1.5">{label}</span>
      <div
        className={`relative ${aspect} w-full max-w-sm overflow-hidden rounded-lg border border-dashed border-border bg-muted/30 group`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick(e.dataTransfer.files?.[0]);
        }}
      >
        {value ? (
          <img src={value} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <button type="button" onClick={() => fileRef.current?.click()} className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-muted-foreground hover:text-primary">
            <ImagePlus className="w-6 h-6" />
            <span className="text-xs">Click or drop an image</span>
          </button>
        )}
        {busy && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-1 mt-2">
        <Btn variant="outline" onClick={() => fileRef.current?.click()} className="!px-2.5 !py-1.5 !text-xs">
          <Upload className="w-3.5 h-3.5" /> {value ? "Replace" : "Upload"}
        </Btn>
        <Btn
          variant="ghost"
          className="!px-2.5 !py-1.5 !text-xs"
          onClick={() => {
            const url = prompt("Paste an image link", value ?? "");
            if (url !== null) onChange(url.trim() || null);
          }}
        >
          <Link2 className="w-3.5 h-3.5" /> Link
        </Btn>
        {value && (
          <Btn variant="ghost" className="!px-2.5 !py-1.5 !text-xs hover:!text-destructive" onClick={() => onChange(null)}>
            <Trash2 className="w-3.5 h-3.5" /> Remove
          </Btn>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
    </div>
  );
}

/** Any file (used for the CV PDF). */
export function FileInput({ value, onChange, accept, label, emptyText }: { value: string | undefined; onChange: (v: string) => void; accept: string; label: string; emptyText: string }) {
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <span className="block text-xs font-medium text-foreground/80 mb-1.5">{label}</span>
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border/70 bg-background/40 p-3">
        <FileText className="w-5 h-5 text-primary shrink-0" />
        <div className="min-w-0 flex-1 text-sm">
          {value ? (
            <a href={value} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all line-clamp-1">
              Uploaded file — open
            </a>
          ) : (
            <span className="text-muted-foreground">{emptyText}</span>
          )}
        </div>
        <Btn variant="outline" disabled={busy} onClick={() => fileRef.current?.click()} className="!py-1.5 !text-xs">
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />} {value ? "Replace" : "Upload"}
        </Btn>
        {value && (
          <Btn variant="ghost" onClick={() => onChange("")} className="!py-1.5 !text-xs hover:!text-destructive">
            Use built-in file
          </Btn>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setBusy(true);
          try {
            onChange(await uploadFile(f, "files"));
            toast.success("File uploaded — remember to save");
          } catch (err) {
            toast.error(`Upload failed: ${(err as Error).message}`);
          }
          setBusy(false);
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lists                                                               */
/* ------------------------------------------------------------------ */

export function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [x] = next.splice(from, 1);
  next.splice(to, 0, x);
  return next;
}

/**
 * Editable list of objects: each item is a collapsible card with
 * move up/down, duplicate and delete.
 */
export function ListEditor<T>({
  items,
  onChange,
  render,
  title,
  create,
  addLabel = "Add",
  empty = "Nothing here yet.",
  defaultOpen = false,
}: {
  items: T[] | undefined;
  onChange: (v: T[]) => void;
  render: (item: NoInfer<T>, set: (patch: Partial<NoInfer<T>>) => void, index: number) => ReactNode;
  title: (item: NoInfer<T>, index: number) => string;
  create: () => NoInfer<T>;
  addLabel?: string;
  empty?: string;
  defaultOpen?: boolean;
}) {
  const list = items ?? [];
  const [open, setOpen] = useState<Set<number>>(() => (defaultOpen ? new Set(list.map((_, i) => i)) : new Set()));
  const toggle = (i: number) => setOpen((s) => {
    const n = new Set(s);
    if (n.has(i)) n.delete(i); else n.add(i);
    return n;
  });
  const update = (i: number, patch: Partial<T>) => onChange(list.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="space-y-2">
      {list.length === 0 && <p className="text-sm text-muted-foreground rounded-lg border border-dashed border-border p-4 text-center">{empty}</p>}
      {list.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={i} className="rounded-lg border border-border/70 bg-background/40">
            <div className="flex items-center gap-1 pl-3 pr-1 py-1">
              <button type="button" onClick={() => toggle(i)} className="flex-1 min-w-0 flex items-center gap-2 text-left py-1.5">
                <ChevronDown className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? "" : "-rotate-90"}`} />
                <span className="truncate text-sm text-foreground">{title(item, i) || <span className="text-muted-foreground italic">Untitled</span>}</span>
              </button>
              <IconBtn title="Move up" onClick={() => onChange(move(list, i, i - 1))}><ArrowUp className="w-3.5 h-3.5" /></IconBtn>
              <IconBtn title="Move down" onClick={() => onChange(move(list, i, i + 1))}><ArrowDown className="w-3.5 h-3.5" /></IconBtn>
              <IconBtn title="Duplicate" onClick={() => onChange([...list.slice(0, i + 1), JSON.parse(JSON.stringify(item)), ...list.slice(i + 1)])}><Copy className="w-3.5 h-3.5" /></IconBtn>
              <IconBtn title="Delete" danger onClick={() => { if (confirm("Remove this item?")) onChange(list.filter((_, j) => j !== i)); }}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
            </div>
            {isOpen && <div className="border-t border-border/60 p-4 space-y-4">{render(item, (patch) => update(i, patch), i)}</div>}
          </div>
        );
      })}
      <Btn
        variant="outline"
        onClick={() => {
          onChange([...list, create()]);
          setOpen((s) => new Set(s).add(list.length));
        }}
        className="w-full border-dashed"
      >
        <Plus className="w-4 h-4" /> {addLabel}
      </Btn>
    </div>
  );
}

/** Editable list of plain strings (bullets, paragraphs). */
export function StringList({ items, onChange, placeholder, multiline, addLabel = "Add line" }: { items: string[] | undefined; onChange: (v: string[]) => void; placeholder?: string; multiline?: boolean; addLabel?: string }) {
  const list = items ?? [];
  return (
    <div className="space-y-2">
      {list.map((s, i) => (
        <div key={i} className="flex items-start gap-1">
          <span className="mt-2.5 w-5 text-right text-[11px] font-mono text-muted-foreground shrink-0">{i + 1}</span>
          <div className="flex-1 min-w-0">
            {multiline ? (
              <Area rows={3} value={s} placeholder={placeholder} onChange={(v) => onChange(list.map((x, j) => (j === i ? v : x)))} />
            ) : (
              <Text value={s} placeholder={placeholder} onChange={(v) => onChange(list.map((x, j) => (j === i ? v : x)))} />
            )}
          </div>
          <div className="flex flex-col sm:flex-row">
            <IconBtn title="Move up" onClick={() => onChange(move(list, i, i - 1))}><ArrowUp className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Move down" onClick={() => onChange(move(list, i, i + 1))}><ArrowDown className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Delete" danger onClick={() => onChange(list.filter((_, j) => j !== i))}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
          </div>
        </div>
      ))}
      <Btn variant="ghost" onClick={() => onChange([...list, ""])} className="!text-xs text-primary">
        <Plus className="w-3.5 h-3.5" /> {addLabel}
      </Btn>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Save bar                                                            */
/* ------------------------------------------------------------------ */

export function SaveBar({ dirty, saving, onSave, onReset, extra }: { dirty: boolean; saving: boolean; onSave: () => void; onReset?: () => void; extra?: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 sm:-mx-8 mt-8 border-t border-border/70 bg-background/90 backdrop-blur px-4 sm:px-8 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`text-xs ${dirty ? "text-primary" : "text-muted-foreground"}`}>{dirty ? "● Unsaved changes" : "All changes saved"}</span>
        <div className="ml-auto flex items-center gap-2">
          {extra}
          {onReset && dirty && (
            <Btn variant="ghost" onClick={onReset} disabled={saving}>
              Discard
            </Btn>
          )}
          <Btn variant="primary" onClick={onSave} disabled={!dirty || saving}>
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save changes
          </Btn>
        </div>
      </div>
    </div>
  );
}

export const formatHint = (
  <>
    Formatting: <code className="font-mono">**bold**</code> · <code className="font-mono">==orange==</code> · <code className="font-mono">[text](https://link)</code>
  </>
);
