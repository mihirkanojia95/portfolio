import Badge from "@/components/shared/Badge";
import { skills } from "@/data/skills";

export default function TechnicalSkills() {
  return (
    <section aria-labelledby="skills-title" className="py-6 md:py-8">
      <h2 id="skills-title" className="mb-2 text-section font-bold tracking-tight">
        Technical skills
      </h2>

      <dl className="divide-y divide-line">
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="grid grid-cols-[30%_1fr] gap-x-3 py-2 leading-snug sm:grid-cols-[10rem_1fr] sm:gap-x-6"
          >
            <dt className="font-bold">{category}</dt>
            <dd className="min-w-0">
              {items.map((skill, index) => (
                <Badge key={skill} variant="inline">
                  {skill}{index < items.length - 1 ? ", " : ""}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
