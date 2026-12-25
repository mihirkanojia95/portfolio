export type ExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  period?: string;
  location: string;
  highlights: { id: string; text: string }[];
  skillsLabel: string;
  skills: string[];
};

export const experiences: ExperienceEntry[] = [
  {
    id: "coding-blocks-ta-2026",
    organization: "Coding Blocks",
    role: "Teaching Assistant | C++ and Data Structures & Algorithms",
    period: "February 2026 – August 2026",
    location: "Pitampura, Delhi",
    highlights: [
      {
        id: "mentoring",
        text: "Mentored students in C++ and Data Structures & Algorithms through personalized problem-solving sessions.",
      },
      {
        id: "algorithm-guidance",
        text: "Helped students break down complex problems into smaller, manageable steps and develop algorithmic thinking.",
      },
      {
        id: "debugging",
        text: "Guided students through debugging techniques, helping them identify logical errors and understand why their solutions failed.",
      },
    ],
    skillsLabel: "Technology stack",
    skills: [
      "C++",
      "Data Structures",
      "Algorithms",
      "Debugging",
      "Problem Solving",
      "Mentoring",
    ],
  },
  {
    id: "bitcs-2025",
    organization: "BITCS",
    role: "Frontend Developer Intern",
    period: "June 2025 – August 2025",
    location: "Gurugram, Haryana",
    highlights: [
      {
        id: "views",
        text: "Developed reusable frontend components for an e-commerce application, including shopping cart, user profile, order history and custom error pages using React and Next.js.",
      },
      {
        id: "api-states",
        text: "Implemented loading and error states to handle API responses and improve the user experience during data fetching.",
      },
      {
        id: "performance",
        text: "Worked on frontend performance improvements using lazy loading, deferred loading of non-critical resources and CDN-served static assets.",
      },
      {
        id: "testing",
        text: "Wrote unit tests using Jest and refactored components to separate UI rendering from application logic.",
      },
    ],
    skillsLabel: "Technology stack",
    skills: ["JavaScript", "React.js", "Next.js", "REST APIs", "Jest", "Git"],
  },
];
