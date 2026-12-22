import Link from "next/link";

export default function MissingPlayground() {
  return (
    <main className="page-container py-16">
      <h1 className="mb-5 text-title">Component not found</h1>
      <Link href="/components" className="text-accent underline">Browse all components</Link>
    </main>
  );
}
