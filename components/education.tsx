import { education } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <section id="education" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-9">
        <Reveal>
          <div className="grid gap-2 border-t border-ink/15 pt-4 sm:grid-cols-[7rem_1fr_auto] sm:items-baseline sm:gap-4">
            <h2 className="label">Education</h2>
            <div>
              <h3 className="text-base font-semibold leading-6 text-ink">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">{education.school}</p>
              <p className="mt-1 text-sm text-muted">{education.location}</p>
            </div>
            <p className="text-sm text-faint sm:text-right">{education.period}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
