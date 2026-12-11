import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/10">
      <div className="mx-auto max-w-shell px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-accent">{profile.name} · India-based</p>
            <h1 className="mt-4 font-display text-[clamp(3.25rem,7vw,5.5rem)] leading-[0.92] tracking-tight text-ink">
              {profile.role}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              {profile.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button asChild size="lg">
                <a href="#work">
                  View Projects <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href={`mailto:${profile.email}`}>
                  <Mail className="size-4" /> Contact Me
                </a>
              </Button>
            </div>

            <div className="mt-5 flex gap-5 text-sm">
              <a className="focus-ring inline-flex items-center gap-1.5 text-muted hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">
                <Github className="size-4" /> GitHub
              </a>
              <a className="focus-ring inline-flex items-center gap-1.5 text-muted hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
