import { principles } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function Principles() {
  return (
    <section className="border-b border-ink/10 bg-raised">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <span className="label block">How I work</span>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Three habits I&apos;d want on my side if I were reviewing my own
              pull request.
            </p>
          </div>

          <div className="grid gap-8 md:col-span-8 md:grid-cols-3 md:gap-6">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 0.05}>
                <div className="border-t border-ink/15 pt-4">
                  <span className="font-mono text-[11px] text-accent">
                    {principle.index}
                  </span>
                  <h3 className="mt-3 font-display text-xl leading-tight text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
