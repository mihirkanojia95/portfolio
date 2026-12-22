"use client";

import { memo, useEffect, useId, useRef, useState } from "react";
import { Highlight } from "prism-react-renderer";

export type SourceTab = {
  id: string;
  label: string;
  language: "tsx" | "css" | "jsx" | "typescript" | "javascript";
  code: string;
  note?: string;
};

function CopyButton({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "pending" | "copied" | "error">("idle");

  useEffect(() => {
    if (status !== "copied" && status !== "error") return;
    const timer = window.setTimeout(() => setStatus("idle"), status === "copied" ? 2000 : 6000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    if (status === "pending") return;
    setStatus("pending");
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button type="button" onClick={copy} aria-disabled={status === "pending"}
        className="mb-2 inline-flex min-h-10 min-w-28 cursor-pointer items-center justify-center gap-2 justify-self-end rounded-lg border border-line px-3 text-caption font-medium hover:bg-subtle sm:col-start-2 sm:row-start-1">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          {status === "copied" ? <path d="m4 12 5 5L20 6" /> : <>
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
          </>}
        </svg>
        {status === "pending" ? "Copying…" : status === "copied" ? "Copied" : "Copy code"}
      </button>
      <span role="status" className={status === "error" ? "col-span-full py-2 text-caption text-error" : "sr-only"}>
        {status === "error" ? "Couldn’t copy automatically. Select the code and use your device’s Copy command." :
          status === "copied" ? "Code copied to clipboard." : ""}
      </span>
    </>
  );
}

// Keep highlighting independent of the carousel's timer and playback state.
const CodeBlock = memo(function CodeBlock({ code, language }: Pick<SourceTab, "code" | "language">) {
  return (
    <Highlight language={language} code={code} theme={{ plain: {}, styles: [] }}>
      {({ tokens }) => (
        <pre className="w-max min-w-full p-3 md:p-5"><code>{tokens.map((line, i) => (
          <span key={i} data-line={i + 1}
            className="before:mr-4 before:inline-block before:w-[3ch] before:select-none before:text-right before:text-muted before:content-[attr(data-line)]">
            {line.map((token, j) => {
              const has = (type: string) => token.types.includes(type);
              let color = "text-ink";
              if (has("comment")) color = "text-muted italic";
              else if (has("string") || has("attr-value")) color = "text-emerald-800 dark:text-emerald-300";
              else if (has("keyword") || has("boolean") || has("number")) color = "text-violet-800 dark:text-violet-300";
              else if (has("attr-name") || has("property")) color = "text-sky-800 dark:text-sky-300";
              else if (has("tag") || has("function") || has("class-name") || has("selector")) color = "text-blue-800 dark:text-blue-300";
              return <span key={j} className={color}>{token.empty ? "" : token.content}</span>;
            })}
            {i < tokens.length - 1 ? "\n" : ""}
          </span>
        ))}</code></pre>
      )}
    </Highlight>
  );
});

export default function SourceCodeViewer({ tabs }: { tabs: SourceTab[] }) {
  const viewerId = useId();
  const [selectedId, setSelectedId] = useState(tabs[0]?.id);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const active = tabs.find(tab => tab.id === selectedId) ?? tabs[0];
  if (!active) return null;

  return (
    <div className="min-w-0">
      <div className="grid grid-cols-1 items-end border-b border-line sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-4">
        <div role="tablist" aria-label="Source files"
          className="row-start-2 flex min-w-0 flex-wrap gap-x-3 sm:row-start-1 sm:gap-x-6">
          {tabs.map((tab, i) => (
            <button type="button" role="tab" key={tab.id}
              ref={node => { buttons.current[i] = node; }}
              id={viewerId + "-tab-" + tab.id}
              aria-controls={viewerId + "-panel-" + tab.id}
              aria-selected={active.id === tab.id}
              tabIndex={active.id === tab.id ? 0 : -1}
              onClick={() => setSelectedId(tab.id)}
              onKeyDown={event => {
                let next;
                if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
                else if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = tabs.length - 1;
                else return;
                event.preventDefault();
                setSelectedId(tabs[next].id);
                buttons.current[next]?.focus();
              }}
              className="min-h-11 cursor-pointer border-b-[3px] border-transparent text-sm font-medium text-secondary hover:text-accent aria-selected:border-accent aria-selected:text-accent md:text-control">
              {tab.label}
            </button>
          ))}
        </div>
        <CopyButton key={active.id + ":" + active.code} code={active.code} />
      </div>
      {tabs.map(tab => (
        <div key={tab.id} role="tabpanel" id={viewerId + "-panel-" + tab.id}
          aria-labelledby={viewerId + "-tab-" + tab.id} hidden={active.id !== tab.id}>
          {tab.note && <p className="mt-3 text-caption text-secondary">{tab.note}</p>}
          {active.id === tab.id && (
            <div tabIndex={0} aria-label="Scrollable code" role="region"
              className="mt-4 max-h-[30rem] overflow-auto rounded-lg bg-subtle">
              <CodeBlock code={tab.code} language={tab.language} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
