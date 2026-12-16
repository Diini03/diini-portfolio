import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Calendar, Clock, ArrowRight, Linkedin } from "lucide-react";
import { Seo } from "@/components/Seo";
import { SubstackIcon } from "@/components/SubstackIcon";
import { SUBSTACK_URL } from "@/lib/links";
import { LogoMark } from "@/components/LogoMark";
import { SubscribeForm } from "@/components/SubscribeForm";
import { useContent } from "@/content/useContent";
import { labelize, postReadTime, sortPosts } from "@/content/helpers";

export default function Blog() {
  const { content } = useContent();
  const allPosts = useMemo(() => sortPosts(content.posts), [content.posts]);
  const categories = useMemo(() => {
    const list = [...content.settings.postCategories];
    allPosts.forEach((p) => {
      if (p.category && !list.includes(p.category)) list.push(p.category);
    });
    return ["all", ...list];
  }, [allPosts, content.settings.postCategories]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return allPosts.filter((post) => {
      const tags = post.details.tags ?? [];
      const matchesSearch =
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        tags.some((tag) => tag.toLowerCase().includes(q));
      const matchesCategory = activeCategory === "all" || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, allPosts]);

  return (
    <div className="min-h-screen animate-fade-in overflow-hidden">
      <Seo
        title="Writing on Data, ML & Analytics | Diini Kahiye"
        description="Essays and short reads on data quality, machine learning fundamentals, SQL and building a data career — written for beginners and practitioners."
        path="/blog"
      />
      <div className="max-w-5xl mx-auto px-6 py-12 overflow-hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        <div className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Writing</h1>
              <span className="text-xs font-mono text-muted-foreground/70">{allPosts.length} posts</span>
            </div>
            <a
              href={SUBSTACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 text-sm font-medium text-primary hover:bg-primary/10 hover:border-primary/60 transition-all"
            >
              <SubstackIcon className="w-3.5 h-3.5" />
              Subscribe on Substack
            </a>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Notes, essays, and short reads on data, machine learning, and the craft of turning information into decisions.
            Everything I publish also goes out on Substack — get it straight to your inbox.
          </p>
        </div>

        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search posts, topics, tags…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-secondary/40 border border-border/60 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => {
            const count = category === "all" ? allPosts.length : allPosts.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-all capitalize font-medium ${
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/60 bg-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {labelize(category)}
                <span className={`text-xs font-mono ${isActive ? "text-primary/70" : "text-muted-foreground/60"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPosts.map((post, index) => {
              const dateLabel = new Date(post.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });
              const isCarousel = post.details.format === "carousel";
              const coverImage = post.cover_url && (isCarousel || post.details.source !== "medium") ? post.cover_url : null;
              return (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group block animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <article className="h-full flex flex-col rounded-lg border border-border/60 bg-card/50 hover:bg-card hover:border-primary/40 transition-all overflow-hidden">
                    {/* Every card gets the same cover area so rows line up. */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary/40 border-b border-border/50">
                        {coverImage ? (
                          <img
                            decoding="async"
                            src={coverImage}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-grid flex items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/30 to-transparent">
                            <LogoMark className="w-14 h-14 opacity-50 group-hover:opacity-80 transition-opacity" title="" />
                          </div>
                        )}
                        {!isCarousel && (
                          <span className="absolute top-2 left-2 inline-flex items-center px-1.5 py-0.5 rounded bg-background/85 backdrop-blur text-[11px] font-mono uppercase tracking-[0.15em] text-foreground/80 border border-border/60">
                            {post.details.source === "medium" ? "Medium" : "Article"}
                          </span>
                        )}
                        {isCarousel && post.details.source === "linkedin" && (
                          <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-background/85 backdrop-blur text-[11px] font-mono uppercase tracking-[0.15em] text-foreground/80 border border-border/60">
                            <Linkedin className="w-2.5 h-2.5 text-[#0A66C2]" />
                            Carousel
                          </span>
                        )}
                    </div>
                    <div className="flex-1 flex flex-col p-4">
                      <div className="flex items-center gap-2 mb-3 text-xs tracking-[0.15em] uppercase text-muted-foreground/70">
                        <span>{labelize(post.category)}</span>
                        <span className="opacity-50">·</span>
                        <span className="inline-flex items-center gap-1 normal-case tracking-normal">
                          <Calendar className="w-3 h-3" />
                          {dateLabel}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground mb-4 line-clamp-3 flex-1">{post.excerpt}</p>

                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/40">
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {postReadTime(post)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:gap-2 transition-all">
                          Read
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
              <Search className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No posts found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-4 text-primary hover:underline text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

        <SubscribeForm source="blog" className="mt-14" />
      </div>
    </div>
  );
}
