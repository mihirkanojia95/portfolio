"use client";

import { useState } from "react";
import { categories, components, type Filter } from "@/data/components";
import ComponentCard from "./ComponentCard";

export default function ComponentGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");

  const search = query.trim().toLowerCase();
  const visible = components.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(search);
    const matchesCategory = category === "All" || item.category === category;
    return matchesName && matchesCategory;
  });

  return (
    <>
      <div className="my-6 flex flex-col gap-4 md:my-9 md:flex-row md:gap-8">
        <label className="relative flex flex-1 items-center">
          <span className="sr-only">Search components</span>
          <svg aria-hidden="true" className="absolute left-4 text-muted" width="21" height="21"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
          </svg>
          <input type="search" value={query} placeholder="Search components..."
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 w-full rounded-lg border border-line bg-surface pl-12 pr-3 placeholder:text-muted" />
        </label>
        <div role="group" aria-label="Filter by category"
          className="flex rounded-lg border border-line bg-subtle text-caption font-medium sm:text-control">
          {categories.map((label) => (
            <button key={label} type="button" aria-pressed={category === label}
              onClick={() => setCategory(label)}
              className="min-h-11 flex-1 cursor-pointer rounded-md px-2 hover:underline aria-pressed:bg-accent aria-pressed:text-on-accent sm:px-5">
              {label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? "component" : "components"} found
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <ComponentCard key={item.slug} item={item} />
        ))}
      </div>
      {visible.length === 0 && (
        <div className="rounded-xl border border-line py-12 text-center">
          <p>No components match your filters.</p>
          <button type="button" className="mt-2 cursor-pointer text-accent underline"
            onClick={() => { setQuery(""); setCategory("All"); }}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
