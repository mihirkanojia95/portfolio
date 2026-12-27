import type { StaticImageData } from "next/image";
import staynest from "@/assets/projects/staynest.webp";
import myPizza from "@/assets/projects/my-pizza.webp";
import trailquest from "@/assets/projects/trailquest.webp";
import trailquestFlights from "@/assets/projects/trailquest-flights.webp";
import trailquestHotels from "@/assets/projects/trailquest-hotels.webp";
import trailquestGuide from "@/assets/projects/trailquest-guide.webp";
import trailquestItinerary from "@/assets/projects/trailquest-itinerary.webp";
import staynestHome from "@/assets/projects/staynest-home.webp";
import staynestCatalog from "@/assets/projects/staynest-catalog.webp";
import staynestDetail from "@/assets/projects/staynest-detail.webp";
import staynestAbout from "@/assets/projects/staynest-about.webp";
import myPizzaMenu from "@/assets/projects/my-pizza-menu.webp";
import myPizzaFilter from "@/assets/projects/my-pizza-filter.webp";
import myPizzaCustomize from "@/assets/projects/my-pizza-customize.webp";
import myPizzaCart from "@/assets/projects/my-pizza-cart.webp";

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: StaticImageData;
  alt: string;
  technologies: string[];
  githubUrl?: string;
  screenshots?: { image: StaticImageData; alt: string; caption: string }[];
} & (
  | { status: "planned" | "built"; liveUrl?: never }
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
    screenshots: [
      {
        image: staynestHome,
        alt: "StayNest guest homepage with mountain scenery and a cabin availability search.",
        caption:
          "Search available cabins by dates, guest count and nightly budget.",
      },
      {
        image: staynestCatalog,
        alt: "Available cabin cards with photographs, amenities, capacity and stay prices.",
        caption: "Compare cabins, amenities and calculated stay prices.",
      },
      {
        image: staynestDetail,
        alt: "Birch Studio reservation summary with date, guest, nightly rate and total controls.",
        caption:
          "Review cabin details, availability and the reservation total.",
      },
      {
        image: staynestAbout,
        alt: "StayNest About page showing mountain scenery and cabin photographs.",
        caption: "Explore the property story and guest information.",
      },
    ],
  },
  {
    slug: "trailquest",
    name: "TrailQuest",
    category: "Full-stack AI-assisted travel planner",
    description:
      "Search worldwide airports, compare live flights and hotels, build a personalized day-by-day itinerary and track your trip budget.",
    status: "live",
    image: trailquest,
    alt: "TrailQuest home page with Himalayan imagery and the travel search form.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "SerpApi",
      "Gemini API",
    ],
    liveUrl: "https://trailquest-ecru.vercel.app/",
    githubUrl: "https://github.com/mihirkanojia95/TrailQuest",
    screenshots: [
      {
        image: trailquestFlights,
        alt: "Flight comparison showing three outbound and return flight pairs with prices, duration and recommendation reasons.",
        caption: "Compare flight pairs by price, duration and stops.",
      },
      {
        image: trailquestHotels,
        alt: "Hotel comparison with property images, ratings, amenities, prices and selection indicators.",
        caption: "Filter stays and update the selected hotel.",
      },
      {
        image: trailquestGuide,
        alt: "Manali destination guide showing landmark photographs and regional food cards.",
        caption: "Explore curated attractions and regional food.",
      },
      {
        image: trailquestItinerary,
        alt: "Day-by-day Manali itinerary with a selected flight, hotel, timeline and estimated budget breakdown.",
        caption: "Review the itinerary and trip budget; print or save it.",
      },
    ],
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
    screenshots: [
      {
        image: myPizzaMenu,
        alt: "MyPizza menu showing the Delhi-themed banner and pizza cards.",
        caption: "Browse pizzas with pictures, ingredients and prices.",
      },
      {
        image: myPizzaFilter,
        alt: "Vegetarian filter selected in the MyPizza menu.",
        caption: "Filter the menu by dietary preference or search for a pizza.",
      },
      {
        image: myPizzaCustomize,
        alt: "Pizza customization dialog with sizes, toppings, quantity and total.",
        caption:
          "Customize pizza size, toppings and quantity before adding to the cart.",
      },
      {
        image: myPizzaCart,
        alt: "MyPizza cart showing a selected pizza, quantity control and checkout total.",
        caption:
          "Review cart items, adjust quantities and see the checkout total.",
      },
    ],
  },
];
