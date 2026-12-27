import Image from "next/image";
import Badge from "@/components/shared/Badge";
import Button from "@/components/shared/Button";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="grid items-start gap-4 py-6 first:pt-0 md:grid-cols-[7fr_5fr] md:gap-8 md:py-4"
    >
      <Image
        src={project.image}
        alt={project.alt}
        loading="lazy"
        sizes="(min-width: 1216px) 635px, (min-width: 768px) 51vw, 90vw"
        className="aspect-[2/1] w-full rounded-lg border border-line bg-surface object-cover object-top"
      />

      <div className="min-w-0 lg:pt-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3
            id={`${project.slug}-title`}
            className="text-project font-bold tracking-tight"
          >
            {project.name}
          </h3>
          <Badge variant={project.status}>
            {project.status === "live"
              ? "Live"
              : project.status === "built"
                ? "Built locally"
                : "Planned"}
          </Badge>
        </div>

        <p className="mt-2 hidden font-semibold md:block">{project.category}</p>
        <p className="mt-1 text-secondary">{project.description}</p>

        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-wrap gap-x-6">
          <Button href={`/projects/${project.slug}`} variant="text">
            Case study →
          </Button>
          {project.liveUrl && (
            <Button href={project.liveUrl} newTab variant="text">
              Live demo <span aria-hidden="true">↗</span>
            </Button>
          )}
          {project.githubUrl && (
            <Button href={project.githubUrl} newTab variant="text">
              GitHub <span aria-hidden="true">↗</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
