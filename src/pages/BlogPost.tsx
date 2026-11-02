import { DbPostDetail } from "@/components/DbDetail";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  ExternalLink,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { SubstackIcon } from "@/components/SubstackIcon";
import { SubscribeForm } from "@/components/SubscribeForm";
import { SUBSTACK_URL } from "@/lib/links";
import { EditorialArticle } from "@/components/blog/EditorialArticle";
import { carouselBlocks } from "@/data/carousel-blocks";
import { articleBlocks } from "@/data/article-blocks";

import imgAiVsMl from "@/assets/blog/ai-vs-ml.webp";
import imgDataCareer from "@/assets/blog/data-career-tips.webp";
import imgMlLearn from "@/assets/blog/ml-learn-from-mistakes.webp";
import imgMlPredict from "@/assets/blog/ml-make-predictions.webp";
import imgSqlJoins from "@/assets/blog/sql-joins.webp";
import imgTechTrends from "@/assets/blog/tech-trends-2025.webp";
import imgDataset from "@/assets/blog/what-makes-dataset-useful.webp";
import { Seo } from "@/components/Seo";

const blogImages: Record<string, string> = {
  "ai-vs-ml": imgAiVsMl,
  "data-career-tips": imgDataCareer,
  "ml-learn-from-mistakes": imgMlLearn,
  "ml-make-predictions": imgMlPredict,
  "sql-joins": imgSqlJoins,
  "tech-trends-2025": imgTechTrends,
  "what-makes-dataset-useful": imgDataset,
};

interface BlogPostData {
  title: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  linkedinUrl: string;
  content: string;
  highlights?: string[];
  references?: { title: string; url: string }[];
  source?: "linkedin" | "medium";
  externalUrl?: string;
}

const blogPostsData: Record<string, BlogPostData> = {
  "why-data-somalia-never-used": {
    title: "Why Most Data in Somalia Never Gets Used",
    date: "2026-06-20",
    readTime: "6 min read",
    category: "data-analysis",
    tags: ["data", "somalia", "humanitarian"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22?sharedUserId=diiniyare74",
    content: `Every year, organizations arrive in Somalia with projects. Before the work starts, data gets collected. Surveys, field assessments, household interviews. After the project ends, more data gets collected. Did it work. How many people were reached.

That data gets cleaned, visualized and put into a report. The report goes to the funder. The funder releases the next budget. The cycle repeats.

If you go to the Humanitarian Data Exchange right now, you will find 488 datasets for Somalia from 75 organizations. Food prices, displacement, population movement, health indicators. All collected, processed and published.

But who is actually using it to make decisions?`,
    highlights: [
      "Data is collected for reports, not for decisions",
      "488 open datasets exist for Somalia — most sit unused",
    ],
  },
  "correlation-vs-causation": {
    title: "Correlation vs Causation",

    date: "2026-06-10",
    readTime: "5 min read",
    category: "data-analysis",
    tags: ["data-analysis", "statistics", "fundamentals"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4?sharedUserId=diiniyare74",
    content: `Correlation means two things move together. Causation means one is making the other happen. One line of Python finds correlation in seconds. Understanding whether it actually means anything takes much longer. Most tutorials skip that second part entirely.

This is the one concept that changed how I read data. Not because it is complicated but because nobody explained it clearly the first time.

What correlation actually is.

When two variables move in the same direction that is correlation. One goes up, the other follows. One drops, the other drops with it. Python gives you a number between minus one and one. Close to one means they move tightly together. Close to zero means they don't. But a strong correlation doesn't tell you why.`,
    highlights: [
      "Correlation is easy to compute — causation is the hard part",
      "A strong correlation never explains why two variables move together",
    ],
  },
  "what-is-a-model": {
    title:
      "What is a model — and why two AIs can give you completely different answers?",
    date: "2026-05-30",
    readTime: "6 min read",
    category: "machine-learning",
    tags: ["ai", "machine-learning", "fundamentals"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669?sharedUserId=diiniyare74",
    content: `You open ChatGPT. You ask it something. You get an answer.

Then you open Claude and ask the exact same thing. The answer is different. Not slightly different — sometimes completely different. One is confident. The other is cautious. One gives you five steps. The other gives you a paragraph.

You sit there wondering: which one is right? Is one broken? Are they guessing?

Neither is broken. And this is not random.

The reason they answer differently comes down to one word you've probably heard but never fully understood: Model.

So what is a model, exactly? A model is a system trained on data to recognize patterns and produce outputs. Different data, different training, different behavior — even if the question is identical.`,
    highlights: [
      "A model is shaped by the data and training it went through",
      "Two AIs answer differently because they are literally different models",
    ],
  },

  "what-makes-dataset-useful": {
    title: "What Makes a Dataset Actually Useful?",
    date: "2026-05-12",
    readTime: "4 min read",
    category: "data-analysis",
    tags: ["data-analysis", "data-quality", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `At first, every dataset looks promising. Thousands of rows. Dozens of columns. The file opens cleanly. You think the hard part is over.

Then you try to actually use it.

Some values are missing in places they shouldn't be. Some columns are named in ways nobody outside the original team would understand. Some fields have nothing to do with the question you're trying to answer. You spend more time wrestling with the data than learning from it — and somewhere in that wrestle, a quiet lesson lands.

Just because a dataset exists doesn't mean it's useful.

A useful dataset is clear — its structure, its units, its labels make sense without a Slack message to the person who built it. A useful dataset is relevant — it actually contains the signal your question needs, not just data that's adjacent to it. And a useful dataset is trustworthy — you know where it came from, when it was last updated, and how it was collected.

Tools come later. SQL, Pandas, Power BI — none of them save you if the input is wrong. Good analysis doesn't start with the tool. It starts with good information, and the discipline to walk away from data that can't answer the question you're really asking.`,
    highlights: [
      "Existence is not usefulness — a dataset must earn its keep",
      "Useful data is clear: structure, units, and labels stand on their own",
      "Useful data is relevant: it answers the actual question, not an adjacent one",
      "Useful data is trustworthy: source, timing, and collection method are known",
      "Tools amplify good data — they cannot rescue bad data",
    ],
  },
  "ml-learn-from-mistakes": {
    title: "How Machine Learning Models Learn From Mistakes",
    date: "2026-04-28",
    readTime: "5 min read",
    category: "machine-learning",
    tags: ["machine-learning", "model-training", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `Machine learning models learn the way people do — by being wrong first.

Early in training, predictions are weak. The model has seen the world for a few thousand examples and its understanding of the patterns is closer to a guess than a judgment. So it predicts, it misses, and then the interesting part begins.

Feedback arrives in the form of a loss — a number that says how wrong the prediction was. The model uses that number to nudge its internal weights, slightly, in a direction that would have produced a better answer. One example wouldn't change much. But this loop runs millions of times, across millions of examples, and the small nudges compound.

Over time, errors decline. Patterns that were noise become signals. The model starts to generalize — handling examples it has never seen with judgments that hold up. What started as a guessing machine becomes a system you can place in front of real decisions.

This is the quiet engine behind every model you trust: predict, fail, measure the failure, correct, repeat. Understanding it changes how you think about machine learning. It stops being magic. It becomes a craft — one where the quality of the feedback loop matters as much as the cleverness of the algorithm.`,
    highlights: [
      "Models start weak — early predictions are closer to guesses",
      "Loss measures how wrong a prediction was, in a single number",
      "Small weight updates compound across millions of iterations",
      "Generalization is the goal: handling examples never seen before",
      "Better feedback loops produce better models, not fancier algorithms",
    ],
  },
  "ml-make-predictions": {
    title: "How Machine Learning Models Make Predictions",
    date: "2026-04-10",
    readTime: "5 min read",
    category: "machine-learning",
    tags: ["machine-learning", "predictions", "explainability"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `Why should anyone trust a number a machine learning model produces?

It's a fair question — especially now, when those numbers are quietly driving real decisions inside companies. Who gets the loan. Which email is spam. Which customer is about to churn. If the only thing you can see is the output, the whole thing can feel like a black box.

But predictions aren't guesses. There's a process underneath, and it's more methodical than most people assume.

When you pass an input to a trained model, the model first translates that input into features — numerical representations it can actually reason about. It then compares those features to patterns it learned during training, weighing some signals more heavily than others based on what it has seen work. The output isn't a single answer pulled out of thin air; it's the most likely answer given the evidence, often paired with a confidence score that tells you how sure the model is.

That confidence matters. A prediction at 0.95 confidence and a prediction at 0.52 confidence look identical on the surface, but they should be treated very differently downstream.

Understanding how the prediction was produced is what separates teams that use ML well from teams that just deploy it. The number is the easy part. The reasoning that led to it is where the trust actually lives.`,
    highlights: [
      "Inputs are converted into features the model can reason about",
      "The model weighs evidence against patterns learned during training",
      "Output is the most likely answer given the evidence, not a guess",
      "Confidence scores reveal how sure the model is — treat them seriously",
      "Trust comes from understanding the process, not just the prediction",
    ],
  },
  "tech-trends-2025": {
    title: "Top 5 Emerging Tech Trends of 2025",
    date: "2025-02-15",
    readTime: "4 min read",
    category: "tech",
    tags: ["ai", "technology", "trends", "2025"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_top-5-emerging-tech-trends-of-2025-activity-7335583585871040514-HiK_?utm_source=share&utm_medium=member_desktop",
    content: `The future is developing more quickly than before. These ground-breaking technologies — from synthetic media to agentic AI — aren't just catchphrases. They're fundamentally altering entire industries and daily life.

Agentic AI represents a shift from reactive to proactive AI systems. Unlike traditional AI that responds to prompts, agentic AI can autonomously plan, execute, and adapt to achieve goals — think AI assistants that can actually complete complex tasks without constant human guidance.

Synthetic Media is revolutionizing content creation. AI-generated images, videos, and audio are becoming indistinguishable from human-created content. While this brings incredible creative possibilities, it also requires new approaches to authenticity and trust.

Edge Computing moves processing closer to where data is generated, reducing latency and bandwidth needs. This is essential for IoT devices, autonomous vehicles, and real-time applications where milliseconds matter.`,
    highlights: [
      "Agentic AI — autonomous systems that plan and execute tasks",
      "Synthetic Media — AI-generated content indistinguishable from real",
      "Edge Computing — processing data closer to the source",
      "Quantum Computing advances — breaking new computational barriers",
      "Extended Reality (XR) — merging physical and digital worlds",
    ],
  },
  "ai-vs-ml": {
    title: "AI vs ML — Quick Examples to Understand the Difference",
    date: "2025-02-10",
    readTime: "3 min read",
    category: "tech",
    tags: ["ai", "machine-learning", "beginners"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_whats-the-difference-between-ai-and-ml-activity-7332661785382072320-o10x?utm_source=share&utm_medium=member_desktop",
    content: `Still confused between Artificial Intelligence and Machine Learning? You're not alone.

AI is the big idea. ML is how it learns from data. Let's break it down.

Artificial Intelligence (AI) is the broader concept of machines being able to carry out tasks in a way that we would consider "smart." It encompasses everything from rule-based systems to advanced neural networks.

Machine Learning (ML) is a specific subset of AI that focuses on the ability of machines to receive data and learn for themselves without being explicitly programmed for every scenario.

A practical example: a chess program using pre-programmed rules is AI but not ML. A chess program that improves by playing millions of games and learning from them is ML.

Another one: spam filters that block emails with certain words are AI. Spam filters that learn from your behavior and improve over time are ML.

Understanding this distinction matters because it shapes how you approach problems and choose solutions.`,
    highlights: [
      "AI is the broader concept of machines performing 'smart' tasks",
      "ML is a subset of AI where machines learn from data",
      "Deep Learning is a subset of ML using neural networks",
      "Every ML system is AI, but not every AI system uses ML",
      "Rule-based systems are AI but not ML",
      "ML requires training data to improve",
    ],
  },
  "data-career-tips": {
    title: "7 Underappreciated Data Career Tips",
    date: "2025-03-28",
    readTime: "5 min read",
    category: "career",
    tags: ["career", "data-science", "tips"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_7-data-career-tips-nobody-talks-about-activity-7325470658199543810-kRcC?utm_source=share&utm_medium=member_desktop",
    content: `These aren't motivational quotes — they're practical lessons drawn from real-world experience, mentor advice, and one impactful read: Build a Career in Data Science by Emily Robinson & Jacqueline Nolis.

Technical skills get you in the door, but communication keeps you in the room. The best data scientists explain complex findings to non-technical stakeholders in ways that drive action.

Domain knowledge is your secret weapon. Understanding the business context often matters more than using the fanciest algorithm. A simple model that solves a real problem beats a complex one that doesn't ship.

Your first job doesn't define your career. Use it to learn, build skills, and discover what you actually enjoy. The data field is vast — analytics, engineering, ML, research, product — you might find your home in any of them.

Imposter syndrome is normal. Even senior data scientists feel it. Focus on learning rather than knowing everything, and remember that everyone started somewhere.`,
    highlights: [
      "Technical skills get you in the door — soft skills get you promoted",
      "Communicate insights to non-technical stakeholders",
      "Build a portfolio that shows impact, not just code",
      "Networking is underrated — join communities, attend events",
      "Business understanding matters as much as statistical knowledge",
      "Don't just clean data — tell its story",
      "Continuous learning is non-negotiable in this field",
    ],
    references: [
      {
        title:
          "Build a Career in Data Science by Emily Robinson & Jacqueline Nolis",
        url: "https://www.manning.com/books/build-a-career-in-data-science",
      },
    ],
  },
  "sql-joins": {
    title: "7 Things I Wish I Knew About SQL JOINs",
    date: "2025-03-15",
    readTime: "4 min read",
    category: "tutorials",
    tags: ["sql", "database", "beginners"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_7-things-i-wish-i-knew-about-sql-joins-activity-7319615813366263809-VN07?utm_source=share&utm_medium=member_desktop",
    content: `"I thought I understood SQL… until I met JOINs." This used to be me.

If you're starting with SQL, JOINs can be confusing — and that's perfectly normal.

Stop using SELECT * — always specify the columns you need. It improves performance and makes your queries clearer.

Understand the JOIN types visually: INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from the left table plus matches. RIGHT JOIN is the opposite. FULL JOIN returns everything.

Use meaningful table aliases — instead of cryptic single letters, use descriptive short names that make your query readable.

Think in relationships — before writing a JOIN, ask yourself: "How are these tables related?" Understanding the relationship makes the JOIN obvious.

Watch out for NULL values — JOINs on columns with NULLs can produce unexpected results. NULL never equals NULL in a JOIN condition.

Start simple, then optimize — get your query working first, then worry about performance.`,
    highlights: [
      "Avoid SELECT * — always specify the columns you need",
      "Understand INNER, LEFT, RIGHT, and FULL JOINs visually",
      "Always consider NULL values when joining tables",
      "Use aliases to make queries more readable",
      "Think about performance — JOINs can be expensive on large tables",
      "Practice with real datasets to build muscle memory",
      "Master ON vs WHERE clause placement for correct results",
    ],
  },
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug ? blogPostsData[slug] : null;

  if (!post && slug) return <DbPostDetail slug={slug} />;
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fade-in">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Post not found
          </h1>
          <p className="text-muted-foreground mb-6">
            The article you're looking for doesn't exist.
          </p>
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

  const isCarousel = post.source === "linkedin";
  const hasArticleBlocks = !!articleBlocks[slug ?? ""];
  const coverImg = isCarousel ? blogImages[slug ?? ""] : undefined;
  const dateLong = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const metaDescription = post.content
    .replace(/[#>*_`\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);

  return (
    <div className="min-h-screen animate-fade-in overflow-hidden">
      <Seo
        title={`${post.title} | Diini Kahiye`}
        description={metaDescription}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: metaDescription,
          datePublished: post.date,
          keywords: post.tags?.join(", "),
          author: { "@type": "Person", name: "Diini Kahiye" },
        }}
      />
      <div className={`${isCarousel || hasArticleBlocks ? "max-w-4xl" : "max-w-2xl"} mx-auto px-4 sm:px-6 py-12`}>
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blog
        </Link>

        {/* Editorial header */}
        <div className="mb-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
            {post.category.replace("-", " ")}
            {isCarousel && (
              <span className="ml-2 text-muted-foreground/70">· LinkedIn Carousel</span>
            )}
          </div>

          <h1
            className={`${
              isCarousel
                ? "text-4xl md:text-5xl font-serif font-bold"
                : "text-3xl md:text-[2.25rem] font-bold"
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
              {post.readTime}
            </span>
            {post.source && !isCarousel && (
              <span className="flex items-center gap-1.5 capitalize">
                <span className="opacity-50">·</span>
                Originally on {post.source}
              </span>
            )}
          </div>
        </div>

        <div className={`${isCarousel ? "border-t-2 border-b border-foreground/80 py-1 mb-8" : "h-px bg-border/60 mb-10"}`}>
          {isCarousel && (
            <div className="h-px bg-foreground/40" />
          )}
        </div>

        {/* Body */}
        {isCarousel ? (
          carouselBlocks[slug ?? ""] ? (
            <div className="mb-12">
              {coverImg && (
                <figure className="mb-8">
                  <img
                    src={coverImg}
                    alt={post.title}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto max-h-[520px] object-cover rounded-xl border border-border/60 shadow-lg"
                  />
                  <figcaption className="mt-2 text-[11.5px] italic text-muted-foreground font-serif text-center">
                    From the LinkedIn carousel · {dateLong}
                  </figcaption>
                </figure>
              )}
              <EditorialArticle blocks={carouselBlocks[slug ?? ""]} />
            </div>
          ) : (
            <article className="mb-12">
              {post.content.split("\n\n").map((paragraph, index) => (
                <p
                  key={index}
                  className="font-serif text-[17px] text-foreground/90 leading-[1.75] mb-5"
                >
                  {paragraph}
                </p>
              ))}
            </article>
          )
        ) : articleBlocks[slug ?? ""] ? (
          <div className="mb-12">
            <EditorialArticle blocks={articleBlocks[slug ?? ""]} />
          </div>
        ) : (
          <article className="mb-12">
            {post.content.split("\n\n").map((paragraph, index) => (
              <p
                key={index}
                className={`text-[17px] text-foreground/90 leading-[1.85] mb-6 text-justify hyphens-auto ${
                  index === 0
                    ? "first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-1.5 first-letter:float-left first-letter:leading-[0.9] first-letter:mt-1"
                    : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </article>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-10">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-secondary/60 text-muted-foreground rounded"
            >
              <Tag className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
        </div>


        {/* Highlights — "What to remember" (only for non-carousel posts; carousels embed takeaways) */}
        {!isCarousel && !hasArticleBlocks && post.highlights && post.highlights.length > 0 && (
          <div className="relative mb-8 pl-5 border-l-2 border-primary/60">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-4 h-4 text-primary" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                What to remember
              </h2>
            </div>
            <div className="space-y-4">
              {post.highlights.slice(0, 2).map((highlight, index) => (
                <p
                  key={index}
                  className="text-[15px] text-foreground/90 leading-relaxed font-medium"
                >
                  {highlight}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* External CTA (Medium or LinkedIn) */}
        {post.source === "medium" && post.externalUrl ? (
          <a
            href={post.externalUrl}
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
        ) : (
          <a
            href={post.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 mb-6 bg-[#0A66C2] text-white font-medium rounded-lg hover:bg-[#0A66C2]/90 transition-all hover:shadow-lg hover:shadow-[#0A66C2]/25"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            View Full Carousel on LinkedIn
            <ExternalLink className="w-4 h-4" />
          </a>
        )}

        <SubscribeForm source="blog-post" className="mb-4" />

        {/* Substack — get posts by email */}
        <a
          href={SUBSTACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 mb-10 px-5 py-4 rounded-lg border border-border/60 bg-secondary/30 hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <SubstackIcon className="w-5 h-5 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                Get posts by email
              </p>
              <p className="text-xs text-muted-foreground truncate">
                I write these on Substack too — new pieces land straight in your inbox.
              </p>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
        </a>

        {/* References */}
        {post.references && post.references.length > 0 && (
          <div className="rounded-xl border border-border/60 bg-secondary/30 p-6 mb-10">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-foreground" />
              </div>
              <h2 className="text-base font-semibold text-foreground">
                References & Resources
              </h2>
            </div>
            <ul className="space-y-2">
              {post.references.map((ref, index) => (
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

        {/* Back to Blog */}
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
