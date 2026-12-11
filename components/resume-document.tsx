import {
  education,
  experience,
  profile,
  projects,
} from "@/lib/data";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 border-b border-ink/20 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
      {children}
    </h2>
  );
}

function Bullets({ items, compact = false }: { items: string[]; compact?: boolean }) {
  return (
    <ul className={`mt-1.5 ${compact ? "space-y-0.5" : "space-y-1"}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-[11.5px] leading-[1.45] text-muted">
          <span className="mt-[7px] h-px w-2.5 shrink-0 bg-ink/30" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResumeDocument() {
  return (
    <article className="sheet rounded-sm px-6 py-7 sm:px-8 sm:py-8 print:border-0 print:px-0 print:py-0 print:shadow-none">
      <header className="avoid-break border-b-2 border-ink pb-3">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[38px] leading-none tracking-tight text-ink">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {profile.role}
            </p>
          </div>
          <p className="text-right text-[10.5px] leading-5 text-muted">
            {profile.location}
            <br />
            {profile.email}
            <br />
            {profile.phone}
          </p>
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] text-faint">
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
          <span>300+ DSA problems</span>
        </p>
      </header>

      <section className="avoid-break mt-3">
        <SectionTitle>Summary</SectionTitle>
        <p className="text-[11.5px] leading-[1.45] text-ink/90">
          Full-stack developer with experience in React, TypeScript, Node.js,
          SQL and NoSQL databases. Built internal operations, e-commerce,
          authentication, file management and AI-powered web workflows.
        </p>
      </section>

      <section className="mt-3">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-2.5">
          {experience.map((item) => (
            <div key={item.company} className="avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[12.5px] font-semibold leading-4 text-ink">
                  {item.role} <span className="font-normal text-muted">| {item.company}</span>
                </h3>
                <span className="shrink-0 text-[10px] text-faint">
                  {item.period} · {item.location}
                </span>
              </div>
              <Bullets
                compact
                items={
                  item.company === "Inkhub Tattoos India"
                    ? [
                        "Built an internal dashboard for employee onboarding, connected accounts, Google Drive and Shopify orders.",
                        "Developed team chat, discussion threads, task management and Shopify/WhatsApp workflows.",
                      ]
                    : item.company === "Totely India"
                      ? [
                          "Built an AI-powered exhibition platform with React, TypeScript, Node.js, Express and MySQL.",
                          "Implemented JWT, REST APIs, GCS uploads and hardened validation, SQL parameterization and rate limiting.",
                        ]
                      : [
                          "Built responsive React and Tailwind interfaces integrated with REST APIs.",
                          "Resolved UI defects and improved component responsiveness.",
                        ]
                }
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-3">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {projects.map((project) => (
            <div key={project.slug} className="avoid-break">
              <h3 className="text-[12.5px] font-semibold leading-4 text-ink">
                {project.name}
              </h3>
              <p className="mt-0.5 text-[9.5px] leading-4 text-faint">
                {project.tech.join(" · ")}
              </p>
              <p className="mt-1 text-[10.5px] leading-[1.42] text-muted">
                {project.slug === "media-automation"
                  ? "Co-developed reusable React components and integrated YouTube OAuth and publishing APIs."
                  : project.slug === "bloodbond"
                    ? "Full-stack blood search platform with Redis caching, Google OAuth, JWT and role-based access."
                    : "Reservation platform with Razorpay payments, JWT authentication and an admin CRUD dashboard."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-3 grid gap-5 sm:grid-cols-2">
        <div>
          <SectionTitle>Technical Skills</SectionTitle>
          <p className="text-[10.5px] leading-[1.55] text-muted">
            <span className="font-semibold text-ink">Languages:</span> JavaScript, TypeScript, Python, HTML, CSS
            <br />
            <span className="font-semibold text-ink">Frontend:</span> React.js, Next.js, Tailwind CSS
            <br />
            <span className="font-semibold text-ink">Backend:</span> Node.js, Express.js, REST APIs, JWT
            <br />
            <span className="font-semibold text-ink">Data & Tools:</span> PostgreSQL, MySQL, MongoDB, Redis, Git, Docker
          </p>
        </div>
        <div>
          <SectionTitle>Education</SectionTitle>
          <h3 className="text-[11.5px] font-semibold leading-4 text-ink">
            {education.school}
          </h3>
          <p className="mt-1 text-[10.5px] leading-4 text-muted">
            {education.degree}
          </p>
          <p className="mt-1 text-[10px] text-faint">
            {education.period} · {education.location}
          </p>
        </div>
      </div>
    </article>
  );
}
