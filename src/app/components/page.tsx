import ComponentGallery from "@/features/components/ComponentGallery";

export const metadata = {
  title: "Components | Mihir Kanojia",
  description: "Browse Mihir Kanojia’s collection of reusable React components.",
};

export default function ComponentsPage() {
  return (
    <main className="page-container pb-16 pt-8 md:pb-24 md:pt-12">
      <h1 className="text-title tracking-tight">Component playground</h1>
      <p className="mt-2 text-secondary md:text-lead">
        Try a component, adjust its props and copy the code into your project.
      </p>
      <ComponentGallery />
    </main>
  );
}
