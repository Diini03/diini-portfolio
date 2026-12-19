import { useState } from "react";
import { Check, Link2, Linkedin, Share2 } from "lucide-react";

/** Share a post: copy link, LinkedIn, X, WhatsApp, or the phone's own share sheet. */
export function ShareButtons({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
  const enc = encodeURIComponent;
  const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const btn =
    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border/60 text-xs text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors";

  return (
    <div className="flex flex-wrap items-center gap-2 mb-10">
      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/80 mr-1">Share</span>
      {canNativeShare && (
        <button type="button" className={`${btn} sm:hidden`} onClick={() => navigator.share({ title, url }).catch(() => {})}>
          <Share2 className="w-3.5 h-3.5" /> Share
        </button>
      )}
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Link2 className="w-3.5 h-3.5" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        <Linkedin className="w-3.5 h-3.5" /> LinkedIn
      </a>
      <a className={btn} href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        <span className="font-bold leading-none">𝕏</span> Post
      </a>
      <a className={btn} href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
