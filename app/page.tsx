import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Principles } from "@/components/principles";
import { SelectedWork } from "@/components/selected-work";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Principles />
        <SelectedWork />
        <Experience />
        <Credentials />
        <About />
        <Contact />
      </main>
    </>
  );
}
