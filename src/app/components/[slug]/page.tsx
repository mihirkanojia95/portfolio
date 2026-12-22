import { notFound } from "next/navigation";
import { components } from "@/data/components";
import StaticPlayground from "@/features/playground/StaticPlayground";

type Props = PageProps<"/components/[slug]">;

export function generateStaticParams() {
  return components.map((item) => ({ slug: item.slug }));
}

function findComponent(slug: string) {
  const item = components.find((component) => component.slug === slug);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = findComponent(slug);
  return { title: `${item.name} playground | Mihir Kanojia` };
}

export default async function PlaygroundPage({ params }: Props) {
  const { slug } = await params;
  const item = findComponent(slug);
  return <StaticPlayground item={item} />;
}
