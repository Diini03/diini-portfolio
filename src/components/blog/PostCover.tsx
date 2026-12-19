import type { Post } from "@/content/types";

/** The image a post shows in lists, or null when it has none worth showing. */
export function postCoverImage(post: Post): string | null {
  const isCarousel = post.details.format === "carousel";
  if (!post.cover_url) return null;
  return isCarousel || post.details.source !== "medium" ? post.cover_url : null;
}

/**
 * Cover area for list cards. Posts without an image get a typographic cover
 * (a large initial) so every card has the same shape.
 */
export function PostCover({ post, className = "", eager = false }: { post: Post; className?: string; eager?: boolean }) {
  const src = postCoverImage(post);
  return (
    <div className={`relative overflow-hidden bg-secondary/40 ${className}`}>
      {src ? (
        <img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/15 via-secondary/40 to-background/40">
          {/* A large initial, magazine style: no repeated text, the title sits below */}
          <span aria-hidden="true" className="font-serif font-bold text-7xl text-primary/35 group-hover:text-primary/55 transition-colors select-none">
            {post.title.trim().charAt(0)}
          </span>
          <span className="absolute bottom-3 right-3 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground/80">
            {post.details.source === "medium" ? "Medium" : "Article"}
          </span>
        </div>
      )}
    </div>
  );
}
