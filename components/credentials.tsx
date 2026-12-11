import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Credentials() {
  return (
    <section id="skills" className="border-b border-ink/10 bg-raised">
      <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-9">
        <SectionHeading
          eyebrow="Technical skills"
          title="Technologies I work with"
        />
        <div className="grid grid-cols-1 gap-x-6 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.02}>
              <div className="min-w-0 border-b border-ink/[0.09] py-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-dark">
                  {group.label}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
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
    </section>
  );
}
