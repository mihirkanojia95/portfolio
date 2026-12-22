import SourceCodeViewer from "@/components/shared/SourceCodeViewer";
import type { CarouselSettings } from "./examples";

export type CarouselFiles = { implementation: string; styles: string };

function generateUsage(settings: CarouselSettings) {
  return `import ImageCarousel from "@/components/shared/ImageCarousel";
import { images } from "@/features/playground/carouselImages";

export default function Gallery() {
  return (
    <ImageCarousel
      images={images}
      label="Mountain landscapes"
      autoplay={${settings.autoplay}}
      interval={${settings.interval}}
      infinite={${settings.infinite}}
      showArrows={${settings.showArrows}}
      showDots={${settings.showDots}}
    />
  );
}`;
}

export default function CarouselSource({ settings, files }: {
  settings: CarouselSettings;
  files: CarouselFiles;
}) {
  return (
    <SourceCodeViewer tabs={[
      { id: "usage", label: "Usage", language: "tsx", code: generateUsage(settings) },
      { id: "component", label: "ImageCarousel.tsx", language: "tsx", code: files.implementation },
      { id: "styles", label: "Styles", language: "css", code: files.styles,
        note: "The carousel uses Tailwind classes in ImageCarousel.tsx. These shared colors and utilities come from src/app/globals.css." },
    ]} />
  );
}
