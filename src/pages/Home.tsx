import { Link } from "react-router-dom";
import { Github, Linkedin, ExternalLink, Star, ArrowRight } from "lucide-react";
import { QuickStatsCard } from "@/components/home/QuickStatsCard";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TrajectoryStrip } from "@/components/home/TrajectoryStrip";
import { WritingCarousel } from "@/components/home/WritingCarousel";
import { SubscribeForm } from "@/components/SubscribeForm";

import { InteractiveGradient } from "@/components/home/InteractiveGradient";
import { useSiteStats } from "@/hooks/useSiteStats";
import { Seo, personJsonLd } from "@/components/Seo";
import { useContent } from "@/content/useContent";
import { Inline } from "@/content/Inline";

export default function Home() {
  const { home } = useContent().content;
  // Counts the visit for the admin Overview (no counter is shown on the page).
  useSiteStats();
  return (
    <div className="animate-fade-in relative">
      <Seo
        title="Diini Kahiye — Data Analyst & Junior Data Scientist"
        description="Portfolio of Diini Kahiye: Power BI dashboards, machine learning models, SQL analysis and data products built in Mogadishu, Somalia."
        path="/"
        jsonLd={personJsonLd}
      />
      <InteractiveGradient />

      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 relative z-10">
        {/* Hero Section */}
        <section className="mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Hi, I'm{" "}
            <span
              className="text-primary inline-block hover:text-primary/80 transition-colors duration-300"
              style={{ textShadow: "0 4px 20px hsl(var(--primary) / 0.25)" }}
            >
              {home.heroName}
            </span>
          </h1>

          <div className="text-muted-foreground text-base leading-relaxed mb-6 space-y-3 max-w-2xl">
            {home.heroParagraphs.map((p, i) => (
              <p key={i}>
                <Inline text={p} />
              </p>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-8 text-sm">
            <a
              href={home.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-muted-foreground/40">·</span>
            <a
              href={home.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/about" className="flex items-center gap-1.5 text-foreground hover:text-primary hover:underline">
              <span>More about me</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-20">
          <h2 className="text-base font-semibold flex items-center gap-2 mb-6 pb-2 border-b border-border/40">
            <Star className="w-4 h-4 text-muted-foreground" />
            Selected Work
          </h2>

          <FeaturedProjects />


          <div className="mt-8 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary/40 text-sm font-medium text-primary hover:bg-primary/10 hover:border-primary/60 transition-all"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Trajectory — Experience + Education with scroll line */}
        <TrajectoryStrip />

        {/* Writing — interactive carousel */}
        <WritingCarousel />

        {/* Subscribe — after reading, invite them to follow along */}
        <section className="mb-20">
          <SubscribeForm source="home" />
        </section>

        {/* Quick Stats */}
        <section>
          <QuickStatsCard />
        </section>
      </div>
    </div>
  );
}
