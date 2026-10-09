import {
  achievements,
  education,
  experience,
  profile,
  profileSummary,
  projects,
  skillGroups,
} from "@/lib/data";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-ink/20 pb-1.5 font-mono text-[11px] uppercase tracking-dossier text-accent">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[13px] leading-6 text-muted">
          <span className="mt-[11px] h-px w-3 shrink-0 bg-ink/30" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResumeDocument() {
  return (
    <article className="sheet rounded-sm px-6 py-8 sm:px-10 sm:py-12 print:px-0 print:py-0">
      {/* ------------------------------------------------ masthead */}
      <header className="avoid-break">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <h1 className="font-display text-4xl leading-none tracking-tight text-ink sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-dossier text-accent">
              {profile.role}
            </p>
          </div>
          <p className="text-right font-mono text-[11px] leading-5 text-muted">
            {profile.location}
            <br />
            {profile.email}
            <br />
            {profile.phone}
          </p>
        </div>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-faint">
          <a
            href={profile.github}
            className="focus-ring rounded-sm hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            github.com/{profile.githubHandle}
          </a>
          <a
            href={profile.linkedin}
            className="focus-ring rounded-sm hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/{profile.linkedinHandle}
          </a>
          <span>leetcode &amp; geeksforgeeks · 300+ problems</span>
        </p>
      </header>

      {/* ------------------------------------------------ profile */}
      <section className="avoid-break mt-7">
        <SectionTitle>Profile</SectionTitle>
        <p className="max-w-3xl text-[13.5px] leading-6 text-ink/90">
          {profileSummary}
        </p>
      </section>

      {/* ------------------------------------------------ skills */}
      <section className="avoid-break mt-7">
        <SectionTitle>Technical skills</SectionTitle>
        <div className="space-y-1.5">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-faint sm:pt-[3px]">
                {group.label}
              </span>
              <span className="text-[13.5px] leading-6 text-ink">
                {group.skills.join(" · ")}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ experience */}
      <section className="mt-7">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-5">
          {experience.map((item) => (
            <div key={item.company} className="avoid-break">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15px] font-semibold leading-5 text-ink">
                  {item.role} <span className="font-normal text-muted">— {item.company}</span>
                </h3>
                <span className="font-mono text-[11px] text-faint">
                  {item.period} · {item.location}
                </span>
              </div>
              <Bullets items={item.bullets} />
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ projects */}
      <section className="mt-7">
        <SectionTitle>Projects</SectionTitle>
        <div className="space-y-5">
          {projects.map((project) => (
            <div key={project.slug} className="avoid-break">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15px] font-semibold leading-5 text-ink">
                  {project.name}{" "}
                  <span className="font-normal text-muted">— {project.tagline}</span>
                </h3>
                <span className="font-mono text-[11px] text-faint">
                  {project.status}
                  {project.liveUrl && (
                    <>
                      {" · "}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring rounded-sm underline decoration-ink/25 underline-offset-2 hover:text-accent"
                      >
                        live
                      </a>
                    </>
                  )}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-faint">
                {project.tech.join(" · ")}
              </p>
              <Bullets items={project.highlights.slice(0, 2)} />
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ education + achievements */}
      <section className="avoid-break mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <SectionTitle>Education</SectionTitle>
          <h3 className="text-[15px] font-semibold leading-5 text-ink">
            {education.school}
          </h3>
          <p className="mt-1 text-[13.5px] leading-6 text-muted">
            {education.degree}
          </p>
          <p className="mt-1 font-mono text-[11px] text-faint">
            {education.period} · {education.location}
          </p>
        </div>

        <div>
          <SectionTitle>Achievements</SectionTitle>
          <ul className="space-y-1.5">
            {achievements.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-[13px] leading-6 text-muted"
              >
                <span className="mt-[11px] h-px w-3 shrink-0 bg-ink/30" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
