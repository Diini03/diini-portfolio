import type { Post } from "@/content/types";
import { sortPosts } from "@/content/helpers";
import { PostCard } from "./PostCard";

/** Up to three posts to read next: same topic first, then the newest others. */
export function RelatedPosts({ current, posts }: { current: Post; posts: Post[] }) {
  const others = sortPosts(posts).filter((p) => p.slug !== current.slug);
  const sameTopic = others.filter((p) => p.category === current.category);
  const picks = [...sameTopic, ...others.filter((p) => p.category !== current.category)].slice(0, 3);
  if (picks.length === 0) return null;
  return (
    <section className="mb-12" aria-labelledby="keep-reading">
      <h2 id="keep-reading" className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
        Keep reading
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {picks.map((p, i) => (
          <PostCard key={p.slug} post={p} index={i} />
        ))}
      </div>
    </section>
  );
}
