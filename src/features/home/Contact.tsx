import Button from "@/components/shared/Button";
import { profile } from "@/data/site";

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      className="mx-3 rounded-xl bg-contact py-5 md:mx-0 md:rounded-none md:py-9"
    >
      <div className="flex flex-col gap-4 px-4 page-container max-md:w-full md:flex-row md:items-center md:justify-between md:px-0">
        <div>
          <h2 id="contact-title" className="mb-1 text-title tracking-tight">
            Let’s talk.
          </h2>
          <p className="leading-snug text-secondary md:text-lead">
            {profile.available && <span className="block">I’m open to frontend roles.</span>}
            Have a project or a question? I’d love to hear from you.
          </p>
          <p className="mt-2 select-all wrap-anywhere font-medium text-accent">{profile.email}</p>
        </div>
        <Button href={`mailto:${profile.email}`} variant="contact">
          <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          <span className="mx-1 text-lg">Email me</span>
          <span aria-hidden="true" className="text-lg">↗</span>
        </Button>
      </div>
    </section>
  );
}
