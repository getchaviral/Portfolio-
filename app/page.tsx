import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
        <Experience />
        <Credentials />
        <Education />
        <Contact />
      </main>
    </>
  );
}
