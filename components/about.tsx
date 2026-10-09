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
                B.Tech CSE, class of 2026
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="font-display text-2xl leading-[1.35] tracking-tight text-ink sm:text-[1.75rem]">
                I started on the frontend because I liked seeing things work, and
                stayed for the backend because that&apos;s where the real
                constraints live.
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
                Since 2025 I&apos;ve been shipping as an intern — first at
                Vaishnav Technologies on responsive UI, now at Totely India on a
                full-stack platform with auth, file storage and an API that has
                to hold up under abuse. Outside work you&apos;ll find me
                grinding DSA (300+ problems and counting) or building yet
                another side project because a weekend without shipping feels
                wasted.
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
                I&apos;m looking for a team that will let me own features end to
                end and review my code honestly. I&apos;ll return the favour.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
