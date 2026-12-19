import type { Post } from "@/content/types";
import { labelize } from "@/content/helpers";

/** The image a post shows in lists, or null when it has none worth showing. */
export function postCoverImage(post: Post): string | null {
  const isCarousel = post.details.format === "carousel";
  if (!post.cover_url) return null;
  return isCarousel || post.details.source !== "medium" ? post.cover_url : null;
}

/**
 * Cover area for list cards. Posts without an image get a typographic cover
 * (topic + first words of the title) so every card has the same shape.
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
        <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-br from-primary/15 via-secondary/40 to-background/40">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-2">{labelize(post.category)}</span>
          <span className="font-serif text-xl leading-snug text-foreground/90 line-clamp-3">{post.title}</span>
        </div>
      )}
    </div>
  );
}
