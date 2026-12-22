import SourceCodeViewer from "@/components/shared/SourceCodeViewer";
import type { PreviewProps } from "./TimelinePreview";

export type TimelineFiles = { implementation: string; styles: string };

function generateUsage({ label, orientation, showTime, showDescription, events }: PreviewProps) {
  return `import Timeline, { type TimelineEvent } from "@/components/shared/Timeline";

export default function OrderProgress() {
  return (
    <Timeline
      label="${label}"
      events={events}
      orientation="${orientation}"
      showTime={${showTime}}
      showDescription={${showDescription}}
    />
  );
}

const events: TimelineEvent[] = ${JSON.stringify(events, null, 2)};`;
}

export default function TimelineSource({ timeline, files }: {
  timeline: PreviewProps;
  files: TimelineFiles;
}) {
  return (
    <SourceCodeViewer tabs={[
      { id: "usage", label: "Usage", language: "tsx", code: generateUsage(timeline),
        note: "This example follows the live preview. Copy it to keep the selected step and display settings." },
      { id: "component", label: "Timeline.tsx", language: "tsx", code: files.implementation },
      { id: "styles", label: "Styles", language: "css", code: files.styles,
        note: "Timeline.tsx uses Tailwind classes and the shared theme from src/app/globals.css." },
    ]} />
  );
}
