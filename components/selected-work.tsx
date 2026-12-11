import { ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

function Status({ status }: { status: Project["status"] }) {
  const live = status === "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${
        live
          ? "border-accent/30 bg-accent/[0.08] text-accent-dark"
            : "border-accent/20 bg-accent/[0.055] text-accent-dark"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${live ? "bg-accent" : "bg-accent/50"}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-9">
        <SectionHeading
          eyebrow="Featured projects"
          title="Projects"
          description="Projects I contributed to, with demos and repositories where public."
        />
        <div className="grid items-stretch gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <article className="sheet flex h-full flex-col rounded-sm transition-colors hover:border-accent/30 p-4">
                <header>
                  <div className="flex flex-wrap items-center gap-3">
                    <Status status={project.status} />
                    <span className="text-xs text-faint">{project.year}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl leading-tight text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-muted">{project.summary}</p>
                </header>
                <div className="mt-3 flex-1">
                  <ul className="space-y-1">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex min-w-0 gap-2 text-xs leading-4 text-muted">
                        <span className="mt-2 h-px w-2.5 shrink-0 bg-accent/50" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <footer className="mt-3 border-t border-ink/10 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.liveUrl && (
                        <Button asChild size="sm">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live demo <ArrowUpRight className="size-3.5" />
                          </a>
                        </Button>
                      )}
                      {project.repoUrl && (
                        <Button asChild size="sm" variant="outline">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Github className="size-3.5" /> Source code
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
