import { useEffect, useMemo, useState } from "react";

/* Shared "unsaved changes" flag so the shell can warn before leaving a page. */
let unsaved = false;
export const hasUnsaved = () => unsaved;
export const setUnsaved = (v: boolean) => {
  unsaved = v;
};

export function confirmLeave() {
  if (!unsaved) return true;
  const ok = confirm("You have unsaved changes. Leave without saving?");
  if (ok) unsaved = false;
  return ok;
}

/** Local draft of a value with dirty tracking; resets when the source changes. */
export function useDraft<T>(source: T) {
  const sourceJson = useMemo(() => JSON.stringify(source), [source]);
  const [draft, setDraft] = useState<T>(() => JSON.parse(sourceJson));
  useEffect(() => {
    setDraft(JSON.parse(sourceJson));
  }, [sourceJson]);
  const dirty = JSON.stringify(draft) !== sourceJson;
  useEffect(() => {
    setUnsaved(dirty);
    return () => setUnsaved(false);
  }, [dirty]);
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
  const patch = (p: Partial<T>) => setDraft((d) => ({ ...d, ...p }));
  const reset = () => setDraft(JSON.parse(sourceJson));
  return { draft, setDraft, patch, dirty, reset };
}
