import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Github, CheckCircle, Copy, Check, BarChart3, Lightbulb, ExternalLink, Trophy } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Seo } from "@/components/Seo";
import { RichBody } from "@/components/RichBody";
import { useContent } from "@/content/useContent";

function codeLanguage(file?: string) {
  const ext = file?.split(".").pop()?.toLowerCase();
  if (ext === "sql") return "sql";
  if (ext === "js" || ext === "jsx") return "javascript";
  if (ext === "ts" || ext === "tsx") return "typescript";
  if (ext === "r") return "r";
  if (ext === "dax") return "sql";
  return "python";
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { content } = useContent();
  const project = content.projects.find((p) => p.slug === id);
  const [copied, setCopied] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Seo noindex title="Project not found | Diini Kahiye" description="This project doesn't exist or has moved." />
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Project not found</h1>
          <Link to="/projects" className="text-primary hover:underline">
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const d = project.details;
  const title = d.fullTitle || project.title;
  const description = d.longDescription || project.description;
  const tools = d.tools?.length ? d.tools : project.stack;
  const charts = d.charts?.length ? d.charts : project.cover_url && !d.longDescription ? [{ title: project.title, image: project.cover_url }] : [];

  const handleCopyCode = async () => {
    if (!d.codeContent) return;
    await navigator.clipboard.writeText(d.codeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen animate-fade-in">
      <Seo
        title={`${title} | Diini Kahiye`}
        description={description.slice(0, 155)}
        path={`/projects/${project.slug}`}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: title,
          description,
          author: { "@type": "Person", name: "Diini Kahiye" },
        }}
      />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to projects
        </Link>

        {d.date && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="w-4 h-4" />
            {d.date}
          </div>
        )}

        <h1 className="text-2xl md:text-3xl font-bold text-primary mb-4">{title}</h1>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 whitespace-pre-line">{description}</p>

        {d.keyInsight && (
          <div className="terminal-card p-4 mb-6 border-l-4 border-l-primary bg-primary/5">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Key Insight</h3>
                <p className="text-sm text-muted-foreground">{d.keyInsight}</p>
              </div>
            </div>
          </div>
        )}

        {/* Spec sheet — role · stack · links */}
        <div className="terminal-card mb-10">
          <div className="terminal-header">
            <div className="flex items-center gap-1.5">
              <div className="terminal-dot terminal-dot-orange" />
              <div className="terminal-dot terminal-dot-blue" />
              <div className="terminal-dot terminal-dot-purple" />
            </div>
            <span className="text-xs text-muted-foreground ml-2">
              <span className="text-primary">project</span> / spec
            </span>
          </div>
          <div className="p-5 md:p-6 space-y-4 text-sm">
            {d.role && (
              <div className="grid grid-cols-[70px_1fr] gap-3 items-start">
                <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground pt-0.5">role</span>
                <span className="text-foreground">{d.role}</span>
              </div>
            )}

            {d.stackEntries && d.stackEntries.length > 0 ? (
              <div className="grid grid-cols-[70px_1fr] gap-3 items-start">
                <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground pt-0.5">stack</span>
                <ul className="space-y-1.5">
                  {d.stackEntries.map((s) => (
                    <li key={s.name} className="flex flex-wrap gap-x-2 items-baseline">
                      <span className="font-mono text-foreground">{s.name}</span>
                      <span className="text-muted-foreground/70">—</span>
                      <span className="text-muted-foreground">{s.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              tools.length > 0 && (
                <div className="grid grid-cols-[70px_1fr] gap-3 items-start">
                  <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground pt-0.5">stack</span>
                  <span className="text-muted-foreground">{tools.join(" · ")}</span>
                </div>
              )
            )}

            {(project.github_url || project.live_url || d.competitionUrl) && (
              <div className="grid grid-cols-[70px_1fr] gap-3 items-start">
                <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground pt-1.5">links</span>
                <div className="flex flex-wrap gap-2">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-primary/40 rounded text-xs text-primary hover:bg-primary/10 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border rounded text-xs text-primary hover:bg-secondary transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      View Code
                    </a>
                  )}
                  {d.competitionUrl && (
                    <a
                      href={d.competitionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded text-xs text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      {d.competitionName || "Competition"}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {charts.length > 0 && (
          <section className="mb-10">
            <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              Visualizations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {charts.map((chart, index) => (
                <div key={index} className="terminal-card overflow-hidden">
                  <div className="terminal-header">
                    <div className="flex items-center gap-1.5">
                      <div className="terminal-dot terminal-dot-red" />
                      <div className="terminal-dot terminal-dot-yellow" />
                      <div className="terminal-dot terminal-dot-green" />
                    </div>
                    <span className="text-xs text-muted-foreground ml-2 truncate">{chart.title}</span>
                  </div>
                  <div className="relative aspect-video bg-card overflow-hidden">
                    <img loading="lazy" decoding="async" src={chart.image} alt={chart.title} className="w-full h-full object-contain" />
                  </div>
                  {"insight" in chart && chart.insight && (
                    <div className="p-3 border-t border-border">
                      <p className="text-xs text-muted-foreground">💡 {chart.insight}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {d.highlights && d.highlights.length > 0 && (
          <section className="mb-10">
            <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              Key Highlights
            </h2>
            <div className="terminal-card p-4">
              <ol className="space-y-3">
                {d.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded bg-secondary flex items-center justify-center text-xs text-foreground shrink-0">
                      {index + 1}
                    </span>
                    {highlight}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {project.body.trim() && (
          <section className="mb-10">
            <RichBody text={project.body} />
          </section>
        )}

        {d.codeContent && (
          <section>
            <div className="terminal-card">
              <div className="terminal-header flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex items-center gap-1.5">
                    <div className="terminal-dot terminal-dot-red" />
                    <div className="terminal-dot terminal-dot-yellow" />
                    <div className="terminal-dot terminal-dot-green" />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">{d.codeFile}</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-500" />
                      <span className="text-green-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                <SyntaxHighlighter
                  language={codeLanguage(d.codeFile)}
                  style={oneDark}
                  showLineNumbers
                  customStyle={{ margin: 0, padding: "1rem", background: "transparent", fontSize: "0.75rem" }}
                  lineNumberStyle={{ color: "hsl(var(--muted-foreground))", opacity: 0.5, minWidth: "2.5em" }}
                >
                  {d.codeContent}
                </SyntaxHighlighter>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
