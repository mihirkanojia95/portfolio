"use client";

import { useState, type ComponentProps } from "react";
import PlaygroundLayout from "./PlaygroundLayout";
import TimelineSource, { type TimelineFiles } from "./TimelineSource";
import TimelinePreview, { getTimelineProps, orderSteps, type TimelineSettings } from "./TimelinePreview";
import Toggle from "./Toggle";

type Props = Omit<ComponentProps<typeof PlaygroundLayout>, "preview" | "controls" | "controlsAction" | "source"> & { files: TimelineFiles };

const defaults: TimelineSettings = {
  orientation: "vertical",
  currentStep: 1,
  showTime: true,
  showDescription: true,
};

const row = "flex flex-wrap items-center justify-between gap-2 border-t border-line py-3 font-medium";
const select = "min-h-10 max-w-full cursor-pointer rounded-lg border border-line bg-surface px-3 text-control";

export default function TimelinePlayground({ files, ...props }: Props) {
  const [settings, setSettings] = useState(defaults);
  const timeline = getTimelineProps(settings);

  function update<K extends keyof TimelineSettings>(key: K, value: TimelineSettings[K]) {
    setSettings(previous => ({ ...previous, [key]: value }));
  }

  return (
    <PlaygroundLayout
      {...props}
      source={<TimelineSource timeline={timeline} files={files} />}
      preview={<TimelinePreview currentStep={settings.currentStep} timeline={timeline} />}
      controlsAction={
        <button type="button" onClick={() => setSettings(defaults)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-medium text-accent hover:underline">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7" />
          </svg>
          Reset
        </button>
      }
      controls={
        <div className="border-b border-line">
          <label className={row}>
            Orientation
            <select className={select} value={settings.orientation}
              onChange={event => {
                const value = event.currentTarget.value;
                if (value === "horizontal" || value === "vertical") update("orientation", value);
              }}>
              <option value="vertical">Vertical</option>
              <option value="horizontal">Horizontal</option>
            </select>
          </label>
          <label className={row}>
            Current step
            <select className={select} value={settings.currentStep}
              onChange={event => update("currentStep", Number(event.currentTarget.value))}>
              {orderSteps.map((step, index) => (
                <option key={step.id} value={index}>{step.title}</option>
              ))}
            </select>
          </label>
          <Toggle label="Show timestamps" checked={settings.showTime}
            onChange={value => update("showTime", value)} />
          <Toggle label="Show descriptions" checked={settings.showDescription}
            onChange={value => update("showDescription", value)} />
        </div>
      }
    />
  );
}
