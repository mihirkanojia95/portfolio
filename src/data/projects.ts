import type { StaticImageData } from "next/image";
import staynest from "@/assets/projects/staynest.webp";
import myPizza from "@/assets/projects/my-pizza.webp";
import trailquest from "@/assets/projects/trailquest.webp";

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: StaticImageData;
  alt: string;
  technologies: string[];
  githubUrl?: string;
} & (
  | { status: "planned"; liveUrl?: never }
  | { status: "live"; liveUrl: string }
);

export const projects: Project[] = [
  {
    slug: "staynest",
    name: "StayNest",
    category: "Hotel booking and management",
    description:
      "A guest booking site and a staff dashboard for managing cabins, reservations and occupancy.",
    status: "live",
    image: staynest,
    alt: "StayNest hotel management dashboard",
    technologies: ["Next.js", "TanStack Query", "Supabase"],
    liveUrl: "https://staynest-amber.vercel.app/",
    githubUrl: "https://github.com/mihirkanojia95/StayNest",
  },
  {
    slug: "my-pizza",
    name: "MyPizza",
    category: "Food ordering application",
    description:
      "Search pizzas and toppings, save favourites and customize your order before checkout.",
    status: "live",
    image: myPizza,
    alt: "The MyPizza menu with vegetarian filters, pizza search and favourite buttons.",
    technologies: ["React", "Redux Toolkit", "React Router"],
    liveUrl: "https://my-pizza-iota.vercel.app/",
    githubUrl: "https://github.com/mihirkanojia95/myPizza",
  },
  {
    slug: "trailquest",
    name: "TrailQuest",
    category: "AI-assisted travel planning",
    description:
      "Compare flights and hotels, plan a day-by-day itinerary and review the total trip budget.",
    status: "planned",
    image: trailquest,
    alt: "TrailQuest concept with a flight search and a three-day itinerary for Manali.",
    technologies: ["Node.js", "Express", "MongoDB", "LLM API"],
  },
];
