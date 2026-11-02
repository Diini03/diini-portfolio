import { Link } from "react-router-dom";
import { Github, Linkedin, ExternalLink, Star, ArrowRight } from "lucide-react";
import { QuickStatsCard } from "@/components/home/QuickStatsCard";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TrajectoryStrip } from "@/components/home/TrajectoryStrip";
import { WritingCarousel } from "@/components/home/WritingCarousel";
import { SubscribeForm } from "@/components/SubscribeForm";

import { ParticleBackground } from "@/components/home/ParticleBackground";
import { InteractiveGradient } from "@/components/home/InteractiveGradient";
import { CompactClickCounter } from "@/components/home/DashboardCard";
import { Seo, personJsonLd } from "@/components/Seo";

export default function Home() {
  return (
    <div className="animate-fade-in relative">
      <Seo
        title="Diini Kahiye — Data Analyst & Junior Data Scientist"
        description="Portfolio of Diini Kahiye: Power BI dashboards, machine learning models, SQL analysis and data products built in Mogadishu, Somalia."
        path="/"
        jsonLd={personJsonLd}
      />
      <InteractiveGradient />
      <ParticleBackground />

      <div className="max-w-4xl mx-auto px-6 pt-20 pb-16 relative z-10">
        {/* Hero Section */}
        <section className="mb-20">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Hi, I'm{" "}
            <span
              className="text-primary inline-block hover:text-primary/80 transition-colors duration-300"
              style={{ textShadow: "0 4px 20px hsl(24 95% 53% / 0.3)" }}
            >
              Diini Kahiye
            </span>
          </h1>

          <div className="text-muted-foreground text-sm leading-relaxed mb-6 space-y-3">
            <p>
              I work at the intersection of{" "}
              <span className="text-foreground font-medium">Data Science</span>,{" "}
              <span className="text-foreground font-medium">Machine Learning</span>, and{" "}
              <span className="text-foreground font-medium">AI</span>.
            </p>
            <p>
              Using Python, SQL, and modern analytics tools like <span className="text-foreground font-medium">Power BI</span>, <span className="text-foreground font-medium">Tableau</span>, and <span className="text-foreground font-medium">Excel</span>, I build projects that turn complex data into practical solutions.
            </p>
          </div>

          <div className="flex items-center gap-3 mb-8 text-sm">
            <a
              href="https://github.com/Diini03"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-muted-foreground/40">·</span>
            <a
              href="https://www.linkedin.com/in/dinikahie/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/about" className="flex items-center gap-1.5 text-green-500 hover:underline">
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
        <section className="mb-20">
          <QuickStatsCard />
        </section>

        {/* Compact Click Counter */}
        <section>
          <CompactClickCounter />
        </section>
      </div>
    </div>
  );
}
