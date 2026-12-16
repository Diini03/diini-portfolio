import type { Post, PostSource } from "../types";
import { list, detail } from "./postData";
import { articleBlocks } from "@/data/article-blocks";
import { carouselBlocks } from "@/data/carousel-blocks";

const covers: Record<string, string> = {
  "ai-vs-ml": "/images/blog/ai-vs-ml.webp",
  "data-career-tips": "/images/blog/data-career-tips.webp",
  "ml-learn-from-mistakes": "/images/blog/ml-learn-from-mistakes.webp",
  "ml-make-predictions": "/images/blog/ml-make-predictions.webp",
  "sql-joins": "/images/blog/sql-joins.webp",
  "tech-trends-2025": "/images/blog/tech-trends-2025.webp",
  "what-makes-dataset-useful": "/images/blog/what-makes-dataset-useful.webp",
};

export const defaultPosts: Post[] = list.map((l): Post => {
  const d = detail[l.slug];
  const isMedium = l.source === "medium";
  // Every post that is not a Medium article came from a LinkedIn carousel.
  const source: PostSource = isMedium ? "medium" : "linkedin";
  const blocks = articleBlocks[l.slug] ?? carouselBlocks[l.slug] ?? [];
  return {
    slug: l.slug,
    title: l.title,
    excerpt: l.excerpt,
    category: l.category,
    cover_url: covers[l.slug] ?? null,
    body: d?.content ?? "",
    blocks,
    medium_url: isMedium ? l.externalUrl ?? l.linkedinUrl : null,
    linkedin_url: isMedium ? null : l.linkedinUrl,
    substack_url: null,
    featured: !!l.featuredOnHome,
    published: true,
    published_at: l.date,
    details: {
      tags: d?.tags ?? l.tags,
      readTime: l.readTime,
      source,
      format: articleBlocks[l.slug] ? "article" : "carousel",
      highlights: d?.highlights,
      references: d?.references,
    },
  };
});

export const defaultPostCategories = ["data-analysis", "machine-learning", "tech", "career", "tutorials"];
