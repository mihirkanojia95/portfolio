"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { ownerName } from "@/data/site";

const links = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Components", href: "/components" },
  { label: "About", href: "/about" },
];

function NavigationLinks() {
  const pathname = usePathname();
  return links.map(({ label, href }) => (
      <Link key={href} href={href} aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
        className="hover:text-accent hover:underline aria-[current]:text-accent max-lg:aria-[current]:rounded-lg max-lg:aria-[current]:bg-contact lg:aria-[current]:underline lg:aria-[current]:decoration-2 lg:aria-[current]:underline-offset-[1.95rem]">
        {label}
      </Link>
    )
  );
}

function Resume() {
  return (
    <a href="/Mihir-Kanojia-Resume.pdf" target="_blank" rel="noopener noreferrer"
      className="flex h-11 items-center justify-center gap-1 rounded-md bg-accent px-4 font-semibold text-on-accent lg:h-10 lg:border lg:border-ink lg:bg-transparent lg:text-ink lg:hover:bg-subtle">
      Resume <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggle.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeMenu() {
      setIsOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeMenu);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [isOpen]);

  return (
    <header
      className="relative z-30 text-control font-medium"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setIsOpen(false);
        }
      }}
    >
      {isOpen && (
        <div aria-hidden="true" onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/30 lg:hidden" />
      )}

      <div className="relative bg-canvas">
        <div className="page-container flex h-16 items-center justify-between border-b border-line lg:h-20">
          <Link href="/" className="flex items-center gap-2 text-base font-bold tracking-tight min-[360px]:text-lg lg:gap-3 lg:text-xl">
            <svg aria-hidden="true" viewBox="0 0 50 26" className="w-9 text-accent min-[360px]:w-11 lg:w-12" fill="currentColor">
              <path d="M0 25 11 1h6l6 13-3 7-6-13-8 17zM20 25 31 1h6L26 25zM31 14 43 1h7L38 14l10 11h-8z" />
            </svg>
            {ownerName}
          </Link>

          <div className="flex items-center gap-1 lg:gap-5">
            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              <NavigationLinks />
            </nav>
            <ThemeToggle />
            <div className="hidden lg:block"><Resume /></div>
            <button
              ref={toggle}
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsOpen(open => !open)}
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-subtle lg:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d={isOpen ? "M5 5l14 14M19 5 5 19" : "M2 5h20M2 12h20M2 19h20"} />
              </svg>
            </button>
          </div>
        </div>

        <nav id="mobile-nav" aria-label="Mobile" hidden={!isOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-2xl bg-canvas shadow-xl lg:hidden">
          <div className="page-container py-5 text-base font-semibold">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className="block rounded-lg px-4 py-3 aria-[current]:bg-contact aria-[current]:text-accent">
              Home
            </Link>
            <div className="mb-5 divide-y divide-line border-b border-line [&>*]:block [&>*]:px-4 [&>*]:py-3">
              <NavigationLinks />
            </div>
            <Resume />
          </div>
        </nav>
      </div>
    </header>
  );
}
