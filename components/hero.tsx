import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { fastFacts, profile } from "@/lib/data";

const statusRows = [
  { label: "Status", value: "Open to SWE roles", dot: true },
  { label: "Based in", value: profile.location },
  { label: "Education", value: "B.Tech CSE · 2026" },
  { label: "GitHub", value: `${profile.githubHandle} · 30 repos` },
  { label: "Email", value: profile.email },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/10">
      <div className="ruled-sheet pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-shell px-5 pt-14 pb-0 sm:px-8 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7 xl:col-span-8">
            <div className="flex items-center gap-3">
              <span className="label">Curriculum Vitae</span>
              <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
              <span className="label">2026</span>
            </div>

            <p className="mt-8 font-mono text-xs uppercase tracking-dossier text-accent">
              {profile.name} — {profile.role}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.95] tracking-tight text-ink">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#work">
                  See selected work <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.resumePdf} download>
                  Download résumé (PDF)
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="size-4" /> Email me
                </a>
              </Button>
            </div>

            <p className="mt-6 flex items-center gap-2 font-mono text-xs text-faint">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location} · available for relocation & remote
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 xl:col-span-4">
            <aside className="sheet h-full rounded-sm p-5 sm:p-6" aria-label="At a glance">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <span className="label">At a glance</span>
                <span className="flex items-center gap-2 font-mono text-[11px] text-live">
                  <span className="size-1.5 rounded-full bg-live" aria-hidden="true" />
                  Available
                </span>
              </div>

              <dl className="mt-4 space-y-0">
                {statusRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/[0.07] py-3 last:border-b-0"
                  >
                    <dt className="label shrink-0">{row.label}</dt>
                    <dd className="text-right text-[13px] leading-5 text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex gap-2">
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-t border-ink/10 sm:mt-16 lg:grid-cols-4">
          {fastFacts.map((fact, index) => (
            <div
              key={fact.label}
              className={[
                "flex flex-col px-1 py-6 sm:py-7",
                index > 1 ? "border-t border-ink/10 lg:border-t-0" : "",
                index === 1 || index === 3 ? "border-l border-ink/10 pl-5" : "",
                index === 2 ? "lg:border-l lg:border-ink/10 lg:pl-5" : "",
              ].join(" ")}
            >
              <dd className="order-1 font-display text-3xl leading-none tracking-tight text-ink sm:text-4xl">
                {fact.value}
              </dd>
              <dt className="label order-2 mt-3 block">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
