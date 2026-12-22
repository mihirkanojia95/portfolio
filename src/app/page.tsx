import Contact from "@/features/home/Contact";
import Experience from "@/features/home/Experience";
import Hero from "@/features/home/Hero";
import Projects from "@/features/home/Projects";
import TechnicalSkills from "@/features/home/TechnicalSkills";

export default function Home() {
  return (
    <main>
      <div className="page-container">
        <Hero />
        <Experience />
        <Projects />
        <TechnicalSkills />
      </div>
      <Contact />
    </main>
  );
}
