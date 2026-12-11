import { profile } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <span className="label block">About</span>
              <p className="mt-4 font-mono text-[11px] leading-5 text-faint">
                {profile.location}
                <br />
                B.Tech CSE, 2026
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="font-display text-2xl leading-[1.35] tracking-tight text-ink sm:text-[1.75rem]">
                I build across the interface and the system behind it.
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
                My recent work includes internal business dashboards, AI-powered
                exhibitions, social publishing, reservations and secure blood
                availability search. I focus on complete features, clear
                interfaces and dependable backend behavior.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
