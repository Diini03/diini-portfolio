import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Search, Tag, X } from "lucide-react";
import { Seo } from "@/components/Seo";
import { SubstackIcon } from "@/components/SubstackIcon";
import { SUBSTACK_URL } from "@/lib/links";
import { SubscribeForm } from "@/components/SubscribeForm";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { PostCard } from "@/components/blog/PostCard";
import { useContent } from "@/content/useContent";
import { labelize, sortPosts } from "@/content/helpers";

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
  // ?tag=sql — set by the tag links on each post
  const [params, setParams] = useSearchParams();
  const activeTag = params.get("tag");
  const clearTag = () => setParams((prev) => { prev.delete("tag"); return prev; }, { replace: true });

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return allPosts.filter((post) => {
      const tags = post.details.tags ?? [];
      const matchesSearch =
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        tags.some((tag) => tag.toLowerCase().includes(q));
      const matchesCategory = activeCategory === "all" || post.category === activeCategory;
      const matchesTag = !activeTag || tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());
      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [searchQuery, activeCategory, activeTag, allPosts]);

  // With no search or filter, the newest post gets the big card and the rest follow.
  const browsing = !searchQuery && activeCategory === "all" && !activeTag;
  const featured = browsing ? filteredPosts[0] : undefined;
  const gridPosts = featured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="min-h-screen animate-fade-in overflow-hidden">
      <Seo
        title="Writing on Data, ML & Analytics | Diini Kahiye"
        description="Essays and short reads on data quality, machine learning fundamentals, SQL and building a data career — written for beginners and practitioners."
        path="/blog"
      />
      <div className="max-w-4xl mx-auto px-6 py-12 overflow-hidden">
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
              <h1 className="text-3xl font-bold text-primary">Writing</h1>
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
          <p className="text-muted-foreground max-w-xl">
            Short, practical reads on data, machine learning and analytics.
          </p>
        </div>

        {/* One compact toolbar: topics (scroll sideways on phones) + search */}
        <div className="flex flex-col-reverse md:flex-row md:items-center gap-3 mb-10">
        <div className="flex gap-1.5 overflow-x-auto md:flex-wrap md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 pb-1 md:pb-0 flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => {
            const count = category === "all" ? allPosts.length : allPosts.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-all capitalize font-medium ${
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/60 bg-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {labelize(category)}
                <span className={`text-[10px] font-mono ${isActive ? "text-primary/70" : "text-muted-foreground/60"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="relative md:w-48 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search posts…"
            aria-label="Search posts"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-secondary/40 border border-border/60 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all"
          />
        </div>
        </div>

        {activeTag && (
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            Posts tagged
            <button
              type="button"
              onClick={clearTag}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 text-primary font-mono text-xs hover:bg-primary/20 transition-colors"
              aria-label={`Remove the ${activeTag} filter`}
            >
              <Tag className="w-3 h-3" /> {activeTag} <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {featured && <FeaturedPost post={featured} />}

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gridPosts.map((post, index) => (
              <PostCard key={post.slug} post={post} index={index} />
            ))}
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
                clearTag();
              }}
              className="mt-4 text-primary hover:underline text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Newsletter comes after the reading, not before it */}
        <SubscribeForm source="blog" className="mt-16" />
      </div>
    </div>
  );
}
