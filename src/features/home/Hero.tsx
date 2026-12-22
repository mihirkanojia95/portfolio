import Button from "@/components/shared/Button";
import { ownerName, profile } from "@/data/site";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={down ? "M8 2v12m-5-5 5 5 5-5" : "M3 13 13 3M4 3h9v9"} />
    </svg>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line py-7 md:py-10">
      {profile.available && (
        <p className="mb-4 flex items-center gap-2 text-control font-medium text-success">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-current" />
          Open to work
        </p>
      )}

      <h1 id="hero-title" className="text-hero">Hi, I’m {ownerName}.</h1>
      <p className="mt-1 text-role font-bold tracking-tight text-accent">{profile.role}</p>

      <p className="mt-4 max-w-[45rem] text-body md:text-lead">
        I build <span className="hidden md:inline">responsive, </span>accessible web apps with React, Next.js and TypeScript.
        <span className="block">I like breaking down complex problems and solving them one step at a time.</span>
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-y-4 md:mt-6">
        <p className="flex w-full items-center gap-2 font-medium md:order-last md:ml-5 md:w-auto md:border-l md:border-line md:pl-5 md:text-control">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 10c0 6-9 13-9 13S3 16 3 10a9 9 0 1 1 18 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {profile.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-7">
          <Button href="#projects">View projects <Arrow down /></Button>
          <div className="flex items-center gap-2 sm:gap-5">
            <Button href={profile.github} newTab variant="text">GitHub <Arrow /></Button>
            <span aria-hidden="true" className="h-4 border-l border-line" />
            <Button href={profile.linkedin} newTab variant="text">LinkedIn <Arrow /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
