import { Link } from "react-router-dom";
import { Clock, Linkedin } from "lucide-react";
import type { Post } from "@/content/types";
import { labelize, postReadTime } from "@/content/helpers";
import { PostCover } from "./PostCover";

/** Compact blog card: same-size cover, topic, title, a two-line summary and read time. */
export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const isCarousel = post.details.format === "carousel";
  const date = new Date(post.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return (
    <Link to={`/blog/${post.slug}`} className="group block animate-fade-in" style={{ animationDelay: `${index * 40}ms` }}>
      <article className="h-full flex flex-col rounded-lg border border-border/60 bg-card/40 hover:bg-card hover:border-primary/40 hover:-translate-y-0.5 transition-all overflow-hidden">
        <div className="relative">
          <PostCover post={post} className="aspect-[16/10] border-b border-border/50" />
          {isCarousel && post.details.source === "linkedin" && (
            <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-background/85 backdrop-blur text-[11px] font-mono uppercase tracking-[0.15em] text-foreground/80 border border-border/60">
              <Linkedin className="w-2.5 h-2.5 text-[#0A66C2]" />
              Carousel
            </span>
          )}
        </div>
        <div className="flex-1 flex flex-col p-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-primary/90 mb-2">{labelize(post.category)}</span>
          <h3 className="text-[15px] font-semibold leading-snug text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            {date} <span className="opacity-50">·</span> <Clock className="w-3 h-3" /> {postReadTime(post)}
          </span>
        </div>
      </article>
    </Link>
  );
}
