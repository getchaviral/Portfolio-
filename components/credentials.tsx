import { achievements, education, skillGroups } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Credentials() {
  return (
    <section id="skills" className="border-b border-ink/10 bg-raised">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Skills & credentials"
          title="The stack, the degree, the receipts."
          description="Grouped by where each one is actually used — no badge wall."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="border-t border-ink/15">
              {skillGroups.map((group, index) => (
                <Reveal key={group.label} delay={index * 0.03}>
                  <div className="grid gap-3 border-b border-ink/[0.09] py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5 sm:py-5">
                    <span className="label pt-1">{group.label}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span key={skill} className="chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="sheet rounded-sm p-5 sm:p-6">
                <span className="label block">Education</span>
                <h3 className="mt-4 font-display text-xl leading-snug text-ink">
                  {education.school}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {education.degree}
                </p>
                <p className="mt-3 font-mono text-[11px] text-faint">
                  {education.period} · {education.location}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-6">
                <span className="label block">Achievements</span>
                <ol className="mt-4 space-y-4 border-t border-ink/15 pt-4">
                  {achievements.map((item, index) => (
                    <li key={item} className="flex gap-4">
                      <span className="font-mono text-[11px] leading-6 text-accent">
                        0{index + 1}
                      </span>
                      <span className="text-sm leading-6 text-muted">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
