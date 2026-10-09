import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
    icon: Phone,
    external: false,
  },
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
        <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <span className="label block">Contact</span>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-tight text-ink">
                Hiring, or just curious? My inbox is open.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-muted">
                I&apos;m final-year, based in Noida, and looking for a full-time
                software engineering role from 2026. Fastest reply is by email.
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="focus-ring mt-8 inline-flex items-center gap-3 rounded-sm border-b-2 border-accent/40 pb-1 font-display text-2xl tracking-tight text-accent transition-colors hover:border-accent sm:text-3xl"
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
                    className="focus-ring group flex items-center justify-between gap-4 border-b border-ink/[0.09] py-4 transition-colors hover:bg-ink/[0.03]"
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

              <a
                href={profile.resumePdf}
                download
                className="focus-ring mt-6 flex items-center justify-between rounded-sm bg-ink px-4 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                Download résumé (PDF)
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print">
        <div className="mx-auto flex max-w-shell flex-col gap-3 px-5 py-7 text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role} ·{" "}
            {profile.location}
          </p>
          <p className="font-mono">
            Next.js · TypeScript · Tailwind CSS · hand-built, no template
          </p>
        </div>
      </footer>
    </>
  );
}
