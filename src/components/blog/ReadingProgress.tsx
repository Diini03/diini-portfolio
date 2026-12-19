import { useEffect, useState, type RefObject } from "react";

/** Thin bar under the navigation that fills as the reader moves through the article. */
export function ReadingProgress({ target }: { target: RefObject<HTMLElement> }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = target.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(Math.max(-rect.top + 120, 0), Math.max(total, 1));
      setProgress(total > 0 ? read / total : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className="fixed top-14 left-0 right-0 z-40 h-0.5 bg-transparent pointer-events-none" aria-hidden="true">
      <div className="h-full bg-primary origin-left transition-transform duration-150 ease-out" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
