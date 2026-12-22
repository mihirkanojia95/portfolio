import Contact from "@/features/home/Contact";
import Button from "@/components/shared/Button";

export const metadata = {title:"About | Mihir Kanojia",description:"My path from electrical engineering at DTU to frontend development and mentoring."};

const stories = [
  ["Education", "Delhi Technological University", "B.Tech in Electrical Engineering · 2022–2026"],
  ["Mentorship", "Round Table DTU", "DSA mentor", "I helped students work through data structures and algorithms. When someone got stuck, we’d trace a small example together and find the first step where the code behaved differently from what they expected."],
  ["Hackathon", "Smart India Hackathon", "Frontend · HTML, CSS and JavaScript", "Our team explored how drone surveillance could help rescue teams locate people during floods. I built the web interface for the project."],
];
export default function About() {
  return <main><article className="page-container py-10 md:py-16">
    <h1 className="text-title tracking-tight">About me</h1>
    <div className="mt-5 max-w-reading space-y-3 text-lead text-secondary">
      <p>I’m Mihir, a frontend developer based in Delhi. I build web apps and reusable components with React, Next.js and TypeScript.</p>
      <p>I like working through the details of everyday interactions. What should happen when you search with a keyboard, change a pizza topping or go back a step in a form?</p>
    </div>
    <div className="my-6 flex flex-wrap gap-x-6"><Button href="/components">Try my components</Button><Button href="/#projects" variant="text">View projects →</Button></div>
    {stories.map(([section,title,detail,body])=><section key={section} className="grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_2fr]">
      <h2 className="text-project">{section}</h2><div><h3 className="text-card">{title}</h3>
      <p className="mt-1 font-medium text-accent">{detail}</p>{body && <p className="mt-3 max-w-prose text-secondary">{body}</p>}</div>
    </section>)}
  </article><Contact/></main>;
}
