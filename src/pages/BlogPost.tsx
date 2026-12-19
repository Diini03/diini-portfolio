import { useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Tag, ExternalLink, Lightbulb, BookOpen } from "lucide-react";
import { SubstackIcon } from "@/components/SubstackIcon";
import { SubscribeForm } from "@/components/SubscribeForm";
import { SUBSTACK_URL } from "@/lib/links";
import { EditorialArticle } from "@/components/blog/EditorialArticle";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RichBody } from "@/components/RichBody";
import { Seo } from "@/components/Seo";
import { useContent } from "@/content/useContent";
import { blockText, labelize, postExternal, postReadTime } from "@/content/helpers";

export default function BlogPost() {
  const { slug } = useParams();
  const { content } = useContent();
  const post = content.posts.find((p) => p.slug === slug);
  const bodyRef = useRef<HTMLDivElement>(null);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fade-in">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">Post not found</h1>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  const d = post.details;
  const isCarousel = d.format === "carousel";
  const hasBlocks = post.blocks.length > 0;
  const tags = d.tags ?? [];
  const external = postExternal(post);
  const dateLong = new Date(post.published_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const metaDescription = (post.excerpt || (hasBlocks ? blockText(post.blocks) : post.body))
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);

  return (
    <div className="min-h-screen animate-fade-in overflow-hidden">
      <Seo
        title={`${post.title} | Diini Kahiye`}
        description={metaDescription}
        path={`/blog/${post.slug}`}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: metaDescription,
          datePublished: post.published_at,
          keywords: tags.join(", "),
          author: { "@type": "Person", name: "Diini Kahiye" },
        }}
      />
      {/* ~70–80 characters per line: comfortable for long reads */}
      <div className={`${isCarousel || hasBlocks ? "max-w-3xl" : "max-w-2xl"} mx-auto px-5 sm:px-6 py-12`}>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blog
        </Link>

        <div className="mb-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
            {labelize(post.category)}
            {isCarousel && d.source === "linkedin" && <span className="ml-2 text-muted-foreground/70">· LinkedIn Carousel</span>}
          </div>

          <h1
            className={`${
              isCarousel ? "text-4xl md:text-5xl font-serif font-bold" : "text-3xl md:text-[2.25rem] font-bold"
            } text-foreground leading-[1.1] mb-5 tracking-tight`}
          >
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {dateLong}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {postReadTime(post)}
            </span>
            {external && !isCarousel && (
              <span className="flex items-center gap-1.5">
                <span className="opacity-50">·</span>
                Originally on {external.platform}
              </span>
            )}
          </div>
        </div>

        <div className={isCarousel ? "border-t-2 border-b border-foreground/80 py-1 mb-8" : "h-px bg-border/60 mb-10"}>
          {isCarousel && <div className="h-px bg-foreground/40" />}
        </div>

        {/* Body */}
        <ReadingProgress target={bodyRef} />
        <div className="mb-12" ref={bodyRef}>
          {isCarousel && post.cover_url && !post.blocks.some((b) => "src" in b && b.src === post.cover_url) && (
            <figure className="mb-8">
              <img
                src={post.cover_url}
                alt={post.title}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto max-h-[520px] object-cover rounded-xl border border-border/60 shadow-lg"
              />
              {d.source === "linkedin" && (
                <figcaption className="mt-2 text-[11.5px] italic text-muted-foreground font-serif text-center">
                  From the LinkedIn carousel · {dateLong}
                </figcaption>
              )}
            </figure>
          )}
          {!isCarousel && post.cover_url && !hasBlocks && (
            <img
              src={post.cover_url}
              alt={post.title}
              className="w-full max-h-96 object-cover rounded-lg border border-border/60 mb-8"
            />
          )}
          {hasBlocks && <TableOfContents blocks={post.blocks} />}
          {hasBlocks ? <EditorialArticle blocks={post.blocks} /> : <RichBody text={post.body} />}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-10">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-secondary/60 text-muted-foreground rounded"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {!hasBlocks && d.highlights && d.highlights.length > 0 && (
          <div className="relative mb-8 pl-5 border-l-2 border-primary/60">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-4 h-4 text-primary" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">What to remember</h2>
            </div>
            <div className="space-y-4">
              {d.highlights.map((highlight, index) => (
                <p key={index} className="text-[15px] text-foreground/90 leading-relaxed font-medium">
                  {highlight}
                </p>
              ))}
            </div>
          </div>
        )}

        {external?.platform === "Medium" && (
          <a
            href={external.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 mb-6 bg-foreground text-background font-medium rounded-lg hover:opacity-90 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
            </svg>
            Read the full story on Medium
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
        {external?.platform === "LinkedIn" && (
          <a
            href={external.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 mb-6 bg-[#0A66C2] text-white font-medium rounded-lg hover:bg-[#0A66C2]/90 transition-all hover:shadow-lg hover:shadow-[#0A66C2]/25"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            {isCarousel ? "View Full Carousel on LinkedIn" : "Read it on LinkedIn"}
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
        {external?.platform === "Substack" && (
          <a
            href={external.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 mb-6 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-all"
          >
            <SubstackIcon className="w-4 h-4" />
            Read it on Substack
            <ExternalLink className="w-4 h-4" />
          </a>
        )}

        <SubscribeForm source="blog-post" className="mb-4" />

        <a
          href={SUBSTACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 mb-10 px-5 py-4 rounded-lg border border-border/60 bg-secondary/30 hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <SubstackIcon className="w-5 h-5 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">Get posts by email</p>
              <p className="text-xs text-muted-foreground truncate">
                I write these on Substack too — new pieces land straight in your inbox.
              </p>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
        </a>

        {d.references && d.references.length > 0 && (
          <div className="rounded-xl border border-border/60 bg-secondary/30 p-6 mb-10">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-foreground" />
              </div>
              <h2 className="text-base font-semibold text-foreground">References & Resources</h2>
            </div>
            <ul className="space-y-2">
              {d.references.map((ref, index) => (
                <li key={index}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {ref.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="text-center pb-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-foreground font-medium rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
}
