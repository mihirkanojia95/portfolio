"use client";

import { useState, type ComponentProps } from "react";
import { ControlledCarousel, useCarouselPlayback } from "@/components/shared/ImageCarousel";
import PlaygroundLayout from "./PlaygroundLayout";
import CarouselSource, { type CarouselFiles } from "./CarouselSource";
import CarouselControls from "./CarouselControls";
import { carouselDefaults, type CarouselSettings } from "./examples";
import { images } from "./carouselImages";

type Props = Omit<ComponentProps<typeof PlaygroundLayout>, "preview" | "controls" | "controlsAction" | "source"> & { files: CarouselFiles };

export default function CarouselPlayground({ files, ...props }: Props) {
  const [settings, setSettings] = useState(carouselDefaults);
  const playback = useCarouselPlayback(images.length, settings.autoplay, settings.infinite);

  function updateSetting<K extends keyof CarouselSettings>(key: K, value: CarouselSettings[K]) {
    setSettings(previous => ({ ...previous, [key]: value }));
    // Re-enabling autoplay follows the device's motion preference.
    if (key === "autoplay") playback.setPlayOverride(null);
  }

  function reset() {
    setSettings(carouselDefaults);
    playback.resetPlayback();
  }

  return (
    <PlaygroundLayout
      {...props}
      source={<CarouselSource settings={settings} files={files} />}
      preview={
        <ControlledCarousel images={images} label="Mountain landscapes"
          {...settings} playback={playback} />
      }
      controlsAction={
        <button type="button" onClick={reset}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-medium text-accent hover:underline">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7" />
          </svg>
          Reset
        </button>
      }
      controls={
        <CarouselControls settings={settings} onChange={updateSetting}
          playing={playback.playing} atEnd={playback.atEnd} onTogglePlayback={playback.togglePlayback} />
      }
    />
  );
}
