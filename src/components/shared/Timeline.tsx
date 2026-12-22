import type { ReactNode } from "react";

export type TimelineStatus = "completed" | "active" | "upcoming";

export type TimelineEvent = {
  id: string;
  title: string;
  status: TimelineStatus;
  time?: string;
  description?: ReactNode;
  icon?: ReactNode;
};

type TimelineProps = {
  events: readonly TimelineEvent[];
  label?: string;
  orientation?: "vertical" | "horizontal";
  showTime?: boolean;
  showDescription?: boolean;
};

const statusStyles = {
  completed: { marker: "bg-accent text-on-accent", line: "before:bg-accent" },
  active: { marker: "bg-muted text-canvas ring-2 ring-muted/30 ring-offset-2 ring-offset-subtle", line: "before:bg-muted/40" },
  upcoming: { marker: "border-2 border-muted/60 text-muted", line: "before:bg-muted/40" },
} satisfies Record<TimelineStatus, { marker: string; line: string }>;

export default function Timeline({
  events,
  label = "Timeline",
  orientation = "vertical",
  showTime = true,
  showDescription = true,
}: TimelineProps) {
  if (events.length === 0) return <p className="text-secondary">No events yet.</p>;

  const horizontal = orientation === "horizontal";
  const layout = horizontal
    ? "min-w-44 flex-1 pt-10 pr-4 before:top-[0.8125rem] before:left-6 before:right-0 before:h-0.5"
    : "pl-10 pb-9 last:pb-0 before:top-7 before:bottom-0 before:left-[0.6875rem] before:w-0.5";

  return (
    <ol aria-label={label} role="list"
      className={horizontal ? "flex overflow-x-auto py-2" : undefined}>
      {events.map(({ id, title, status, time, description, icon }) => {
        const style = statusStyles[status];
        return (
          <li key={id} aria-current={status === "active" ? "step" : undefined}
            className={`relative before:absolute last:before:hidden ${layout} ${style.line}`}>
            <span aria-hidden="true" className={`absolute top-1 left-0.5 grid size-5 place-items-center rounded-full text-xs ${style.marker}`}>
              {icon}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="min-w-0 font-bold leading-7 tracking-tight wrap-anywhere sm:text-lg">
                {title}<span className="sr-only"> ({status})</span>
              </span>
              {showTime && time && (
                <span className="text-caption text-secondary tabular-nums wrap-anywhere">{time}</span>
              )}
            </div>
            {showDescription && description != null && (
              <div className="mt-1 text-control text-secondary wrap-anywhere">{description}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
