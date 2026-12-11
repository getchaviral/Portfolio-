import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  {
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <>
      <section id="contact" className="border-b border-ink/10">
        <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-9">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <span className="label block">Contact</span>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-tight text-ink">
                Let&apos;s work together.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                I&apos;m available for full-time software engineering roles.
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="focus-ring mt-4 inline-flex items-center gap-3 rounded-sm border-b-2 border-accent/40 pb-1 font-display text-xl tracking-tight text-accent transition-colors hover:border-accent"
              >
                {profile.email}
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="border-t border-ink/15">
                {links.map(({ label, value, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="focus-ring group flex items-center justify-between gap-4 border-b border-ink/[0.09] py-3 transition-colors hover:bg-ink/[0.03]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        className="size-4 shrink-0 text-faint"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="label block">{label}</span>
                        <span className="block truncate text-sm text-ink">
                          {value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-faint transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print">
        <div className="mx-auto flex max-w-shell flex-col gap-2 px-5 py-4 text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role} ·{" "}
            {profile.location}
          </p>
        </div>
      </footer>
    </>
  );
}
