import { experiences, type ExperienceEntry } from "@/data/experience";

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="grid gap-3 py-5 md:grid-cols-[1fr_2fr] md:gap-8 md:py-6">
      <div>
        <h3 className="text-card font-bold tracking-tight">{entry.organization}</h3>
        <p className="font-semibold">{entry.role}</p>
        <p className="mt-1 text-caption italic text-secondary">
          {entry.period && <>{entry.period}<span className="md:hidden"> · </span></>}
          <span className="md:block">{entry.location}</span>
        </p>
      </div>

      <div>
        <ul className="list-disc space-y-2 pl-5">
          {entry.highlights.map((point) => (
            <li key={point.id}>{point.text}</li>
          ))}
        </ul>
        <h4 id={entry.id + "-skills"} className="mt-4 text-control font-semibold">{entry.skillsLabel}</h4>
        <ul aria-labelledby={entry.id + "-skills"} className="mt-2 flex flex-wrap gap-2">
          {entry.skills.map((skill) => (
            <li key={skill} className="rounded-md bg-subtle px-3 py-1 text-badge font-medium">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-b border-line pt-6 md:pt-8">
      <h2 id="experience-title" className="text-section font-bold tracking-tight">
        Experience
      </h2>
      <div className="divide-y divide-line">
        {experiences.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}
