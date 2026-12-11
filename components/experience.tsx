import { experience } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-9">
        <SectionHeading
          eyebrow="Experience"
          title="Relevant experience"
        />

        <div>
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.05}>
              <article className="relative border-t border-ink/10 py-4 pl-4 before:absolute before:bottom-4 before:left-0 before:top-4 before:w-px before:bg-accent/30 after:absolute after:left-[-2px] after:top-5 after:size-1 after:rounded-full after:bg-accent md:py-5">
                <header className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="break-words font-display text-xl leading-tight tracking-tight text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {item.company} <span className="font-normal text-faint">· {item.type} · {item.location}</span>
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs leading-5 text-accent">
                    {item.period}
                  </p>
                </header>

                <ul className="mt-2 space-y-1">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex min-w-0 gap-2 text-sm leading-5 text-muted"
                    >
                      <span
                        className="mt-3 h-px w-3 shrink-0 bg-accent/60"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex min-w-0 flex-wrap items-baseline gap-1.5">
                  <span className="mr-1 text-[10px] font-medium text-accent-dark">
                    {item.technologyLabel}
                  </span>
                  {item.technologies.map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
          <div className="border-t border-ink/10" />
        </div>
      </div>
    </section>
  );
}
