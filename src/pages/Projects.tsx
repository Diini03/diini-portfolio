import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Seo } from "@/components/Seo";
import { useContent } from "@/content/useContent";
import { groupProjects, projectLink } from "@/content/helpers";

export default function Projects() {
  const { content } = useContent();
  const groups = groupProjects(content.projects, content.settings.projectCategories);

  return (
    <div className="min-h-screen animate-fade-in">
      <Seo
        title="Projects — Power BI, Machine Learning & SQL | Diini Kahiye"
        description="Selected data projects: Somalia displacement dashboards in Power BI, deep-learning crop disease detection, SQL business analysis and data tools."
        path="/projects"
      />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Projects</h1>
        <p className="text-muted-foreground text-sm mb-12">
          Selected technical work across machine learning, data analysis, and product engineering.
        </p>

        <div className="space-y-14">
          {groups.map((group) => (
            <section key={group.name}>
              <div className="flex items-center gap-3 mb-5">
                <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground/80">
                  {group.name}
                </h2>
                <div className="flex-1 h-px bg-border/40" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.projects.map((project) => {
                  const link = projectLink(project);
                  const image = project.cover_url || project.details.coverDark;
                  return (
                    <Link
                      key={project.slug}
                      to={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="block rounded-lg border border-border/60 bg-card/50 hover:bg-card hover:border-primary/40 transition-all group overflow-hidden flex flex-col"
                    >
                      {image && (
                        <div className="relative overflow-hidden h-32">
                          <img
                            loading="lazy"
                            decoding="async"
                            src={image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          {project.live_url && (
                            <span className="absolute top-2 right-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded">
                              Live
                            </span>
                          )}
                        </div>
                      )}

                      <div className="p-4 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">
                            {project.title}
                          </h3>
                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                        </div>
                        <p className="text-xs text-muted-foreground flex-1 line-clamp-3 mb-3">
                          {project.description}
                        </p>
                        <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground/70 mt-auto">
                          {project.stack.join(" · ")}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
