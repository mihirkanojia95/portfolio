import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { studies } from "@/data/studies";
import Badge from "@/components/shared/Badge";
import Button from "@/components/shared/Button";

type Props = PageProps<"/projects/[slug]">;
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
function getProject(slug:string){return projects.find(p=>p.slug===slug) ?? notFound();}
export async function generateMetadata({params}:Props){
  const p=getProject((await params).slug);
  return {title:p.name+" | Mihir Kanojia",description:p.description};
}
export default async function ProjectPage({params}:Props){
  const p=getProject((await params).slug), s=studies[p.slug];
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  const rows=[
    ["The problem",s.problem],
    ["Features",<ul key="features" className="grid gap-3 sm:grid-cols-2">{s.features.map(f=><li key={f} className="flex gap-2"><span aria-hidden className="text-accent">✓</span>{f}</li>)}</ul>],
    ["Architecture",s.architecture],["Technology choices",s.decisions],["Challenge",s.challenge],["Implementation details",s.details]
  ] as const;
  return <main className="page-container py-9 md:py-12">
    <Link href={"/#"+p.slug} className="font-medium text-accent hover:underline">← All projects</Link>
    <div className="mt-6 flex flex-wrap items-center gap-4"><h1 className="text-title tracking-tight">{p.name}</h1><Badge variant={p.status}>{p.status==="live"?"Live":"Concept"}</Badge></div>
    <p className="mt-3 max-w-reading text-lead text-secondary">{p.description}</p>
    <div className="my-5 flex flex-wrap items-center gap-2">{p.technologies.map(t=><Badge key={t}>{t}</Badge>)}
    {p.liveUrl&&<Button href={p.liveUrl} variant="text">Live demo ↗</Button>}
    {p.githubUrl&&<Button href={p.githubUrl} variant="text">GitHub ↗</Button>}</div>
    <figure className="mb-9 overflow-hidden rounded-xl border border-line">
      <Image src={p.image} alt={p.alt} sizes="(min-width: 1216px) 1120px, 100vw" className="block h-auto w-full"/>
    </figure>
    {rows.map(([title,body])=><section key={title} className="grid gap-3 border-t border-line py-7 md:grid-cols-[1fr_2fr] md:gap-8">
      <h2 className="text-card">{title}</h2><div className="text-secondary">{body}</div>
    </section>)}
    <Link className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-contact px-6 py-5 text-accent hover:underline" href={"/projects/"+next.slug}>Next project <span className="text-card">{next.name} →</span></Link>
  </main>
}
