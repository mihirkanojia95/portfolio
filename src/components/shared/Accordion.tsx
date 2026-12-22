import type { ReactNode } from "react";

type AccordionItem = {
  label: string;
  content: ReactNode;
  icon?: string;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-surface">
      {items.map(({ label, content, icon }) => (
        <details key={label} className="group">
          <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-card md:p-6 [&::-webkit-details-marker]:hidden">
            {icon && <svg aria-hidden="true" className="size-6 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d={icon} />
            </svg>}
            {label}
            <svg aria-hidden="true" className="ml-auto size-5 shrink-0 group-open:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m4 7 6 6 6-6" />
            </svg>
          </summary>
          <div className="px-4 pb-5 text-secondary md:px-6">{content}</div>
        </details>
      ))}
    </div>
  );
}
