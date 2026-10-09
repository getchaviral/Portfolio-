import { experience } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Experience"
          title="Two internships. Both remote, both shipping real code."
          description="Totely India, current. Vaishnav Technologies, summer 2025. Full résumé with the same detail on the second page."
        />

        <div>
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.05}>
              <article className="grid gap-5 border-t border-ink/10 py-9 md:grid-cols-12 md:gap-8 md:py-11">
                <div className="md:col-span-4 lg:col-span-3">
                  <p className="font-mono text-[13px] leading-5 text-accent">
                    {item.period}
                  </p>
                  <p className="label mt-3 block">
                    {item.type} · {item.location}
                  </p>
                </div>

                <div className="md:col-span-8 lg:col-span-9">
                  <h3 className="font-display text-2xl leading-tight tracking-tight text-ink sm:text-[1.75rem]">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.company}</p>

                  <ul className="mt-5 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-6 text-muted"
                      >
                        <span
                          className="mt-3 h-px w-4 shrink-0 bg-accent/50"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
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
