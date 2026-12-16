import { useState } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, Trash2 } from "lucide-react";
import type { EditorialBlock } from "@/components/blog/EditorialArticle";
import { Area, Btn, Field, IconBtn, ImageInput, ListEditor, Select, StringList, Text, move } from "./ui";

type BlockType = EditorialBlock["type"];

const BLOCKS: { type: BlockType; label: string; hint: string }[] = [
  { type: "lede", label: "Opening paragraph", hint: "First paragraph with a large first letter" },
  { type: "paragraph", label: "Paragraph", hint: "Normal text" },
  { type: "heading", label: "Heading", hint: "Section title" },
  { type: "figure", label: "Image", hint: "Full width, or beside a paragraph" },
  { type: "wrap", label: "Image in text", hint: "Text flows around a smaller image" },
  { type: "pullquote", label: "Quote", hint: "Big highlighted quote" },
  { type: "stats", label: "Numbers", hint: "Two or three big figures" },
  { type: "callout", label: "Callout box", hint: "Titled note" },
  { type: "takeaways", label: "Key takeaways", hint: "Numbered summary list" },
];

const labelOf = (t: BlockType) => BLOCKS.find((b) => b.type === t)?.label ?? t;

function create(type: BlockType): EditorialBlock {
  switch (type) {
    case "lede":
    case "paragraph":
    case "heading":
      return { type, text: "" };
    case "figure":
      return { type, src: "", alt: "", side: "full" };
    case "wrap":
      return { type, src: "", alt: "", float: "right", text: "" };
    case "pullquote":
      return { type, text: "" };
    case "stats":
      return { type, items: [{ value: "", label: "" }] };
    case "callout":
      return { type, title: "", body: "" };
    case "takeaways":
      return { type, items: [""] };
  }
}

function preview(b: EditorialBlock): string {
  switch (b.type) {
    case "lede":
    case "paragraph":
    case "heading":
    case "pullquote":
      return b.text;
    case "figure":
      return b.caption || b.alt || b.text || "";
    case "wrap":
      return b.caption || b.text;
    case "callout":
      return b.title;
    case "stats":
      return b.items.map((i) => `${i.value} ${i.label}`).join(" · ");
    case "takeaways":
      return b.items.join(" · ");
  }
}

function AddMenu({ onAdd, compact }: { onAdd: (t: BlockType) => void; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <Btn variant={compact ? "ghost" : "outline"} onClick={() => setOpen((o) => !o)} className={compact ? "!text-xs !py-1 text-primary" : "w-full border-dashed"}>
        <Plus className="w-4 h-4" /> {compact ? "Insert below" : "Add block"}
      </Btn>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute z-40 left-0 right-0 sm:right-auto sm:w-80 mt-1 rounded-xl border border-border bg-popover shadow-xl p-1.5 grid gap-0.5">
            {BLOCKS.map((b) => (
              <button
                key={b.type}
                type="button"
                onClick={() => {
                  onAdd(b.type);
                  setOpen(false);
                }}
                className="text-left rounded-lg px-3 py-2 hover:bg-muted"
              >
                <span className="block text-sm text-foreground">{b.label}</span>
                <span className="block text-[11px] text-muted-foreground">{b.hint}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function BlockFields({ block, set }: { block: EditorialBlock; set: (b: EditorialBlock) => void }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const patch = (p: Record<string, unknown>) => set({ ...block, ...p } as any);
  switch (block.type) {
    case "lede":
    case "paragraph":
      return <Area rows={block.type === "lede" ? 4 : 5} value={block.text} onChange={(v) => patch({ text: v })} placeholder="Write here…" />;
    case "heading":
      return <Text value={block.text} onChange={(v) => patch({ text: v })} placeholder="Heading" />;
    case "pullquote":
      return (
        <div className="grid gap-4">
          <Area rows={2} value={block.text} onChange={(v) => patch({ text: v })} placeholder="The quote" />
          <Field label="Who said it (optional)"><Text value={block.attribution} onChange={(v) => patch({ attribution: v || undefined })} /></Field>
        </div>
      );
    case "figure":
      return (
        <div className="grid sm:grid-cols-2 gap-6">
          <ImageInput value={block.src} onChange={(v) => patch({ src: v ?? "" })} />
          <div className="space-y-4">
            <Field label="Layout">
              <Select value={block.side} onChange={(v) => patch({ side: v })} options={[{ value: "full", label: "Full width" }, { value: "left", label: "Image left, text right" }, { value: "right", label: "Image right, text left" }] as const} />
            </Field>
            <Field label="Caption"><Text value={block.caption} onChange={(v) => patch({ caption: v || undefined })} /></Field>
            <Field label="Image description (for screen readers)"><Text value={block.alt} onChange={(v) => patch({ alt: v })} /></Field>
          </div>
          {block.side !== "full" && (
            <Field label="Text beside the image" className="sm:col-span-2"><Area rows={4} value={block.text} onChange={(v) => patch({ text: v || undefined })} /></Field>
          )}
        </div>
      );
    case "wrap":
      return (
        <div className="grid sm:grid-cols-2 gap-6">
          <ImageInput value={block.src} onChange={(v) => patch({ src: v ?? "" })} />
          <div className="space-y-4">
            <Field label="Image side"><Select value={block.float} onChange={(v) => patch({ float: v })} options={["right", "left"] as const} /></Field>
            <Field label="Caption"><Text value={block.caption} onChange={(v) => patch({ caption: v || undefined })} /></Field>
            <Field label="Image description"><Text value={block.alt} onChange={(v) => patch({ alt: v })} /></Field>
          </div>
          <Field label="Text around the image" hint="Leave a blank line between paragraphs." className="sm:col-span-2"><Area rows={6} value={block.text} onChange={(v) => patch({ text: v })} /></Field>
        </div>
      );
    case "stats":
      return (
        <ListEditor
          defaultOpen
          items={block.items}
          onChange={(v) => patch({ items: v })}
          title={(s) => `${s.value} ${s.label}`}
          create={() => ({ value: "", label: "" })}
          addLabel="Add number"
          render={(s, setS) => (
            <div className="grid grid-cols-2 gap-4">
              <Field label="Number"><Text value={s.value} onChange={(v) => setS({ value: v })} placeholder="95%" /></Field>
              <Field label="Label"><Text value={s.label} onChange={(v) => setS({ label: v })} /></Field>
            </div>
          )}
        />
      );
    case "callout":
      return (
        <div className="grid gap-4">
          <Field label="Title"><Text value={block.title} onChange={(v) => patch({ title: v })} /></Field>
          <Field label="Text"><Area rows={3} value={block.body} onChange={(v) => patch({ body: v })} /></Field>
        </div>
      );
    case "takeaways":
      return (
        <div className="grid gap-4">
          <Field label="Title (optional)"><Text value={block.title} onChange={(v) => patch({ title: v || undefined })} placeholder="Key Takeaways" /></Field>
          <StringList items={block.items} onChange={(v) => patch({ items: v })} addLabel="Add point" />
        </div>
      );
  }
}

export function BlockEditor({ blocks, onChange }: { blocks: EditorialBlock[]; onChange: (b: EditorialBlock[]) => void }) {
  const insertAt = (i: number, t: BlockType) => onChange([...blocks.slice(0, i), create(t), ...blocks.slice(i)]);
  return (
    <div className="space-y-3">
      {blocks.length === 0 && (
        <p className="text-sm text-muted-foreground rounded-lg border border-dashed border-border p-6 text-center">
          No blocks yet. Start with an opening paragraph, then add headings, images and quotes.
        </p>
      )}
      {blocks.map((b, i) => (
        <div key={i} className="rounded-xl border border-border/70 bg-background/40">
          <div className="flex items-center gap-1 pl-3 pr-1 py-1 border-b border-border/50">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary shrink-0">{labelOf(b.type)}</span>
            <span className="text-xs text-muted-foreground truncate flex-1 min-w-0 px-2">{preview(b)}</span>
            <IconBtn title="Move up" onClick={() => onChange(move(blocks, i, i - 1))}><ArrowUp className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Move down" onClick={() => onChange(move(blocks, i, i + 1))}><ArrowDown className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Duplicate" onClick={() => onChange([...blocks.slice(0, i + 1), JSON.parse(JSON.stringify(b)), ...blocks.slice(i + 1)])}><Copy className="w-3.5 h-3.5" /></IconBtn>
            <IconBtn title="Delete block" danger onClick={() => { if (confirm("Delete this block?")) onChange(blocks.filter((_, j) => j !== i)); }}><Trash2 className="w-3.5 h-3.5" /></IconBtn>
          </div>
          <div className="p-4">
            <BlockFields block={b} set={(nb) => onChange(blocks.map((x, j) => (j === i ? nb : x)))} />
            <div className="mt-2 -mb-1">
              <AddMenu compact onAdd={(t) => insertAt(i + 1, t)} />
            </div>
          </div>
        </div>
      ))}
      <AddMenu onAdd={(t) => insertAt(blocks.length, t)} />
    </div>
  );
}
