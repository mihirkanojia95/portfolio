import { ownerName, profile } from "@/data/site";

export default async function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="page-container mt-auto pb-4 pt-3 text-caption font-medium md:py-5 md:text-control">
      <div className="flex flex-col gap-1 border-t border-line pt-1 md:flex-row md:items-center md:justify-between md:border-0 md:pt-0">
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 sm:gap-x-8 md:order-last">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:underline">
            GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:underline">
            LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#top" className="ml-auto inline-flex min-h-11 items-center gap-1 hover:underline">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </nav>
        <p>© {year} {ownerName}</p>
      </div>
    </footer>
  );
}
