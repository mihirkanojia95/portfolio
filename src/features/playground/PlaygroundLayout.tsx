import Accordion from "@/components/shared/Accordion";
import Link from "next/link";
import type { ReactNode } from "react";

type PlaygroundLayoutProps = {
  title: string;
  description: string;
  preview: ReactNode;
  controls: ReactNode;
  controlsAction?: ReactNode;
  source: ReactNode;
  documentation: ReactNode;
  explanation: ReactNode;
};

export default function PlaygroundLayout({
  title, description, preview, controls, controlsAction, source, documentation, explanation,
}: PlaygroundLayoutProps) {
  const panel = "min-w-0 rounded-xl border border-line bg-surface p-4 md:p-6";
  const sections = [
    { label: "Props documentation", content: documentation, icon: "M12 6Q7 2 2 5v15q5-3 10 1 5-4 10-1V5q-5-3-10 1v15" },
    { label: "How it works", content: explanation, icon: "M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7Z" },
  ];

  return (
    <main className="page-container py-8 md:pb-16 md:pt-10">
      <Link href="/components" className="font-medium text-accent hover:underline">
        <span aria-hidden="true">← </span>All components
      </Link>
      <h1 className="mt-4 text-title tracking-tight">{title}</h1>
      <p className="mt-2 text-secondary md:text-lead">{description}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section className={panel}>
          <h2 className="mb-4 text-project">Live preview</h2>
          {preview}
        </section>
        <section className={`${panel} flex flex-col`} aria-label="Props">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-project">Props</h2>
            {controlsAction}
          </div>
          {controls}
        </section>
      </div>
      <section id="source" tabIndex={-1} className={`${panel} mt-6 scroll-mt-6`}>
        <h2 className="mb-4 text-project">Source code</h2>
        {source}
      </section>
      <div className="mt-8">
        <Accordion items={sections} />
      </div>
    </main>
  );
}
