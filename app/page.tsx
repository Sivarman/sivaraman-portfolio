import { About } from "@/sections/about";
import { Achievements } from "@/sections/achievements";
import { Certifications } from "@/sections/certifications";
import { Contact } from "@/sections/contact";
import { Experience } from "@/sections/experience";
import { Hero } from "@/sections/hero";
import { Projects } from "@/sections/projects";
import { Skills } from "@/sections/skills";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Certifications />
      <Contact />
    </>
  );
}
