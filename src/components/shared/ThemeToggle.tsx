"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function handleClick() {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }

  // Both icons are in the initial HTML. CSS shows just the available action.
  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-transparent text-ink hover:bg-subtle"
    >
      <span className="dark:hidden">
        <span className="sr-only">Switch to dark mode</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        </svg>
      </span>
      <span className="hidden dark:block">
        <span className="sr-only">Switch to light mode</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
      </span>
    </button>
  );
}
