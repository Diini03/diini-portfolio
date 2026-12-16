import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Award,
  CheckCircle,
  ExternalLink,
  Lock,
  Link2,
} from "lucide-react";
import { Seo, personJsonLd } from "@/components/Seo";
import { AgeCounter } from "@/components/about/AgeCounter";
import { useContent, useResumeUrl } from "@/content/useContent";
import { Inline } from "@/content/Inline";

export default function About() {
  const { about } = useContent().content;
  const RESUME_URL = useResumeUrl();
  const skillCategories = about.skills;
  const certifications = about.certifications;
  return (
    <div className="min-h-screen">
      <Seo
        title="About Diini Kahiye — Data Analyst in Mogadishu"
        description="Who I am, how I work with data, the tools I use daily, and the certifications behind my data analysis and machine learning practice."
        path="/about"
        jsonLd={personJsonLd}
      />
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          About <span className="text-primary">Me</span>
        </h1>

        {/* Bio + Portrait */}
        <div className="grid md:grid-cols-[1fr_240px] gap-8 mb-10 items-start">
          <div className="space-y-4 text-muted-foreground text-sm leading-relaxed order-2 md:order-1">
            {about.bio.map((p, i) => (
              <p key={i}>
                <Inline text={p} />
              </p>
            ))}
          </div>

          <div className="order-1 md:order-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent rounded-2xl blur-md opacity-60 group-hover:opacity-100 transition" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card aspect-[4/5]">
                <img
                          decoding="async"
                  src={about.photo}
                  alt="Diini Kahiye"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                />
              </div>
            </div>
            <AgeCounter />
          </div>
        </div>

        {/* Actions — CV + Linktree side by side */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          >
            <Download className="w-4 h-4" />
            Download My CV
          </a>

          <a
            href={about.linktreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Warning: contains every link I've ever made 👀"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary/40 text-sm font-medium text-primary hover:bg-primary/10 hover:border-primary/60 transition-all"
          >
            <Link2 className="w-4 h-4" />
            Peek at my Linktree
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>


        {/* Skills & Technologies — editorial */}
        <section className="mb-12">
          <h2 className="text-base font-semibold mb-6 flex items-center gap-2">
            <span className="text-primary">&lt;/&gt;</span>
            Skills &amp; Technologies
          </h2>

          <div className="divide-y divide-border/50">
            {skillCategories.map((category, ci) => (
              <div
                key={ci}
                className="grid grid-cols-[110px_1fr] gap-4 items-start py-3"
              >
                <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground/80 pt-1">
                  {category.name}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-xs border border-border/60 text-foreground/80 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications - Modern terminal-style cards */}
        <section className="mb-12">
          <h2 className="text-base font-semibold mb-6 flex items-center gap-2">
            <Award className="w-4 h-4 text-primary" />
            Certifications
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {certifications.map((cert, index) => {
              const isLinked = !!cert.url;
              const Wrapper: any = isLinked ? "a" : "div";
              const wrapperProps = isLinked
                ? {
                    href: cert.url!,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {};

              return (
                <Wrapper
                  key={index}
                  {...wrapperProps}
                  className={`group relative flex flex-col rounded-2xl border border-border bg-card/50 p-7 transition-all duration-300 ${
                    isLinked
                      ? "hover:border-primary/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
                      : "opacity-90"
                  }`}
                >
                  {/* Large logo */}
                  {cert.logo && <div className="w-20 h-20 rounded-xl overflow-hidden border border-border/60 bg-background shrink-0 mb-6 group-hover:scale-[1.03] transition-transform">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={cert.logo}
                      alt={cert.provider}
                      className="w-full h-full object-cover"
                    />
                  </div>}

                  <h3 className="text-lg font-semibold text-foreground leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5">
                    {cert.provider} · {cert.year}
                  </p>

                  <div className="mt-auto pt-6 flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Verified
                    </span>
                    {isLinked ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                        View
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-secondary/60 text-muted-foreground border border-border/60">
                        <Lock className="w-3.5 h-3.5" />
                        Soon
                      </span>
                    )}
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
