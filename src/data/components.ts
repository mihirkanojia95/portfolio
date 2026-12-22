import type { StaticImageData } from "next/image";
import timeline from "@/assets/components/timeline.webp";
import carousel from "@/assets/components/image-carousel.webp";
import autocomplete from "@/assets/components/autocomplete.webp";
import table from "@/assets/components/data-table.webp";
import upload from "@/assets/components/file-upload.webp";
import form from "@/assets/components/multi-step-form.webp";

export const categories = ["All", "Display", "Inputs", "Data"] as const;
export type Filter = (typeof categories)[number];

export type ComponentItem = {
  slug: string;
  name: string;
  category: Exclude<Filter, "All">;
  preview: StaticImageData;
};

export const components: ComponentItem[] = [
  { slug: "timeline", name: "Timeline", category: "Display", preview: timeline },
  { slug: "image-carousel", name: "Image Carousel", category: "Display", preview: carousel },
  { slug: "autocomplete", name: "Autocomplete", category: "Inputs", preview: autocomplete },
  { slug: "data-table", name: "Data Table", category: "Data", preview: table },
  { slug: "file-upload", name: "File Upload", category: "Inputs", preview: upload },
  { slug: "multi-step-form", name: "Multi-Step Form", category: "Inputs", preview: form },
];
