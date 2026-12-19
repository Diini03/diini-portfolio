import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import type { Post } from "@/content/types";
import { labelize, postReadTime } from "@/content/helpers";
import { PostCover } from "./PostCover";

/** Large card for the newest post at the top of the blog. */
export function FeaturedPost({ post }: { post: Post }) {
  const date = new Date(post.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return (
    <Link to={`/blog/${post.slug}`} className="group block mb-12 animate-fade-in">
      <article className="grid md:grid-cols-2 rounded-xl border border-border/60 bg-card/50 hover:border-primary/40 hover:bg-card transition-all overflow-hidden">
        <PostCover post={post} eager className="aspect-[16/10] md:aspect-auto md:min-h-[280px] border-b md:border-b-0 md:border-r border-border/50" />
        <div className="flex flex-col p-6 md:p-8">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">
            Latest · {labelize(post.category)}
          </span>
          <h2 className="text-2xl md:text-[1.7rem] font-bold leading-tight text-foreground group-hover:text-primary transition-colors mb-3">
            {post.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-6">{post.excerpt}</p>
          <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              {date} <span className="opacity-50">·</span> <Clock className="w-3.5 h-3.5" /> {postReadTime(post)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
              Read <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
