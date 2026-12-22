export type PropRow = {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
};

export default function PropsTable({ caption, rows }: { caption: string; rows: PropRow[] }) {
  return (
    <>
      <dl aria-label={caption} className="divide-y divide-line rounded-lg border border-line sm:hidden">
        {rows.map(({ name, type, defaultValue, description }) => (
          <div key={name} className="p-3">
            <dt className="font-semibold text-accent"><code>{name}</code></dt>
            <dd className="mt-1 space-y-2 text-control">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-caption text-muted">
                <code>{type}</code>
                <span>{defaultValue === undefined ? "Required" : <>Default <code>{defaultValue}</code></>}</span>
              </div>
              <p>{description}</p>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mb-2 hidden text-caption text-muted sm:block min-[884px]:hidden">Scroll sideways to read all columns.</p>
      <div role="region" aria-label={caption} tabIndex={0}
        className="hidden sm:block overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[46rem] text-left text-control">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-subtle text-ink">
            <tr>
              <th scope="col" className="sticky left-0 bg-subtle px-3 py-3">Prop</th>
              <th scope="col" className="px-3 py-3">Type</th>
              <th scope="col" className="px-3 py-3">Default</th>
              <th scope="col" className="px-3 py-3">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {rows.map(({ name, type, defaultValue, description }) => (
              <tr key={name} className="align-top">
                <th scope="row" className="sticky left-0 border-r border-line bg-surface px-3 py-3 text-accent">
                  <code>{name}</code>
                </th>
                <td className="whitespace-nowrap px-3 py-3"><code>{type}</code></td>
                <td className="whitespace-nowrap px-3 py-3">
                  {defaultValue === undefined
                    ? <span className="rounded-md bg-contact px-2 py-1 text-caption font-medium text-accent">Required</span>
                    : <code>{defaultValue}</code>}
                </td>
                <td className="min-w-64 px-3 py-3 leading-relaxed">{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
