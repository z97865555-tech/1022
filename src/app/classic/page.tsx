import { AboutMe } from "@/components/AboutMe";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Skill } from "@/components/Skill";
import { WorksList } from "@/components/works/WorksList";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper">
      <Hero />
      <AboutMe />
      <section id="works" className="px-6 py-32 md:px-12 lg:px-20">
        <WorksList />
      </section>
      <Skill />
      <Contact />
    </main>
  );
}
