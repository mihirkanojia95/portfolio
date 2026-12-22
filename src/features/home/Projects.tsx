import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-b border-line pt-6 md:pt-8">
      <h2 id="projects-title" className="mb-5 text-section font-bold tracking-tight">
        Projects
      </h2>
      <div className="divide-y divide-line md:divide-y-0">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
