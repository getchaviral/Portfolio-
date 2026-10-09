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
          ? "border-live/30 bg-live/[0.07] text-live"
          : "border-ink/15 bg-ink/[0.04] text-faint"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${live ? "bg-live" : "bg-faint"}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Selected work"
          title="Four things I built — and what's actually inside them."
          description="Two are live and in use, one is a side project with a real user flow, one is being built right now. Links to the code go straight to the repository."
        />

        <div>
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <article className="group grid gap-6 border-t border-ink/10 py-9 transition-colors hover:bg-ink/[0.015] md:grid-cols-12 md:gap-8 md:py-11">
                <header className="md:col-span-4 lg:col-span-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-faint">
                      {project.index}
                    </span>
                    <Status status={project.status} />
                  </div>
                  <h3 className="mt-4 font-display text-3xl leading-none tracking-tight text-ink">
                    {project.name}
                  </h3>
                  <p className="label mt-3">{project.tagline}</p>
                  <p className="mt-3 font-mono text-[11px] text-faint">
                    {project.year}
                  </p>
                </header>

                <div className="md:col-span-5 lg:col-span-6">
                  <p className="text-[15px] leading-7 text-ink">
                    {project.summary}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-6 text-muted"
                      >
                        <span
                          className="mt-3 h-px w-4 shrink-0 bg-accent/50"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="md:col-span-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-2">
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
                    {!project.liveUrl && (
                      <p className="font-mono text-[11px] leading-5 text-faint">
                        Currently being built — code private until it&apos;s
                        presentable.
                      </p>
                    )}
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
          <div className="border-t border-ink/10" />
        </div>
      </div>
    </section>
  );
}
