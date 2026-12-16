import { useState } from "react";
import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { useContent } from "@/content/useContent";
import { projectLink } from "@/content/helpers";
import type { Project } from "@/content/types";

const byRank = (a: Project, b: Project) =>
  (a.details.homeRank ?? 999) - (b.details.homeRank ?? 999) || a.sort_order - b.sort_order;

export function FeaturedProjects() {
  const { content } = useContent();
  const projects = content.projects;
  const tabs = [
    { id: "featured", label: "Featured", projects: projects.filter((p) => p.featured).sort(byRank) },
    ...content.home.projectTabs.map((t) => ({
      id: t.category,
      label: t.label,
      projects: projects
        .filter((p) => p.details.onHome && p.category.toLowerCase() === t.category.toLowerCase())
        .sort(byRank),
    })),
  ].filter((t) => t.projects.length > 0);

  const [active, setActive] = useState("featured");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  if (!current) return null;

  return (
    <div>
      <div role="tablist" aria-label="Project categories" className="flex flex-wrap items-center gap-1.5 mb-5">
        {tabs.map((t) => {
          const isActive = t.id === current.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(t.id)}
              className={[
                "px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide transition-all border",
                isActive
                  ? "bg-primary/10 border-primary/50 text-primary"
                  : "bg-muted/30 border-border/40 text-muted-foreground hover:text-foreground hover:border-border",
              ].join(" ")}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {current.projects.map((p) => {
          const link = projectLink(p);
          return (
            <FeaturedProjectCard
              key={p.slug}
              slug={p.slug}
              category={p.category}
              title={p.details.homeTitle || p.title}
              description={p.details.homeDescription || p.description}
              metric={p.details.metric}
              href={link.href}
              external={link.external}
            />
          );
        })}
      </div>
    </div>
  );
}
