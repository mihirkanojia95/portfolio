import Link from "next/link";
import Image from "next/image";
import type { ComponentItem } from "@/data/components";

type ComponentCardProps = {
  item: ComponentItem;
};

export default function ComponentCard({ item }: ComponentCardProps) {
  const href = `/components/${item.slug}`;
  const action = "relative z-10 grid size-9 place-items-center rounded-md border border-line text-muted hover:bg-subtle hover:text-accent";

  return (
    <article className="relative rounded-xl border border-line bg-surface p-2.5">
      <Image
        src={item.preview}
        alt=""
        sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw"
        className="aspect-[7/5] w-full rounded-lg bg-subtle object-cover"
      />
      <div className="flex items-center gap-2 px-1 pb-1 pt-4">
        <h2 className="mr-auto text-card tracking-tight"><Link className="after:absolute after:inset-0 after:rounded-xl hover:underline" href={href}>{item.name}</Link></h2>
        <Link href={`${href}#source`} className={action}
          aria-label={`${item.name} usage example`} title="View usage example">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
          </svg>
        </Link>
        <Link href={href} className={action}
          aria-label={`${item.name} playground`} title="Open playground">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 19 19 5M7 5h12v12" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
