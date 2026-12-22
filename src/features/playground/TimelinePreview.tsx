import { useEffect, useRef } from "react";
import Timeline, { type TimelineStatus } from "@/components/shared/Timeline";

export const orderSteps = [
  {
    id: "placed", title: "Order placed", time: "10:24 AM",
    completed: "Your order has been received.",
    active: "Your order has been received.",
    upcoming: "Waiting for your order.",
  },
  {
    id: "preparing", title: "Preparing", time: "10:42 AM",
    completed: "Your order is ready.",
    active: "We’re preparing your order.",
    upcoming: "Preparation will begin shortly.",
  },
  {
    id: "delivery", title: "Out for delivery", time: "11:36 AM",
    completed: "Your order left the restaurant.",
    active: "Your order is on its way.",
    upcoming: "Your order will be on its way soon.",
  },
  {
    id: "delivered", title: "Delivered", time: "11:55 AM",
    completed: "Your order was delivered.",
    active: "Your order has been delivered.",
    upcoming: "Estimated arrival at your address.",
  },
];

export type TimelineSettings = {
  orientation: "vertical" | "horizontal";
  currentStep: number;
  showTime: boolean;
  showDescription: boolean;
};

function getStatus(index: number, currentStep: number): TimelineStatus {
  if (index < currentStep) return "completed";
  if (index === currentStep) return "active";
  return "upcoming";
}

export function getTimelineProps({ currentStep, ...display }: TimelineSettings) {
  const events = orderSteps.map((step, index) => {
    const status = getStatus(index, currentStep);
    return {
      id: step.id,
      title: step.title,
      status,
      time: status === "upcoming" ? `Est. ${step.time}` : step.time,
      description: step[status],
    };
  });

  return { label: "Order progress", events, ...display };
}

export type PreviewProps = ReturnType<typeof getTimelineProps>;

export default function TimelinePreview({ currentStep, timeline }: {
  currentStep: number;
  timeline: PreviewProps;
}) {
  const preview = useRef<HTMLDivElement>(null);
  // Keep the selected marker visible without scrolling the whole page.
  useEffect(() => {
    const list = preview.current?.querySelector("ol");
    const active = list?.querySelector('[aria-current="step"]');
    if (!list || !active) return;
    if (timeline.orientation === "vertical") {
      list.scrollLeft = 0;
      return;
    }
    const bounds = list.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.left < bounds.left) list.scrollLeft += item.left - bounds.left;
    else if (item.right > bounds.right) list.scrollLeft += item.right - bounds.right;
  }, [currentStep, timeline.orientation]);

  return (
    <div ref={preview} className="rounded-lg bg-subtle px-4 py-7 sm:px-8 sm:py-10">
      <Timeline {...timeline} />
    </div>
  );
}
