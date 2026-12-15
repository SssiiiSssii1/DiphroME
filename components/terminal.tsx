"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

export type TerminalEntry = {
  id: string;
  /** Informational label shown at the prompt. Not a real shell operation. */
  command: string;
  /** Plain-text informational output. */
  lines: string[];
};

type TerminalProps = {
  user: string;
  entries: TerminalEntry[];
};

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function TerminalOutput({
  text,
  reducedMotion,
}: {
  text: string;
  reducedMotion: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index = Math.min(index + 2, text.length);
      setCount(index);
      if (index >= text.length) window.clearInterval(timer);
    }, 14);

    return () => window.clearInterval(timer);
  }, [text, reducedMotion]);

  return (
    <>
      <pre aria-hidden="true" className="whitespace-pre-wrap break-words">
        {reducedMotion ? text : text.slice(0, count)}
        <span className="terminal-cursor" />
      </pre>
      <span className="sr-only">{text}</span>
    </>
  );
}

/**
 * A quiet, read-only terminal display. It presents personal reference
 * information as a small set of labelled entries — it does not execute
 * anything, and it makes no claim to be a real shell.
 */
export function Terminal({ user, entries }: TerminalProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();

  const current = entries[active];
  const full = useMemo(() => current?.lines.join("\n") ?? "", [current]);

  function focusTab(next: number) {
    const wrapped = (next + entries.length) % entries.length;
    setActive(wrapped);
    tabRefs.current[wrapped]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab(active + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab(active - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(entries.length - 1);
        break;
    }
  }

  if (!current) return null;

  return (
    <div className="term sk-b overflow-hidden">
      <div className="term-bar">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <span className="term-title">
          {user}@portfolio — reference
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Reference topics"
        onKeyDown={onKeyDown}
        className="term-tabs"
      >
        {entries.map((entry, index) => {
          const selected = index === active;
          return (
            <button
              key={entry.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`terminal-tab-${entry.id}`}
              aria-selected={selected}
              aria-controls="terminal-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className="term-tab"
            >
              {entry.command}
            </button>
          );
        })}
      </div>

      <div
        id="terminal-panel"
        role="tabpanel"
        aria-labelledby={`terminal-tab-${current.id}`}
        className="term-body"
      >
        <p className="mb-3">
          <span className="term-prompt">{user}@portfolio</span>
          <span className="term-path">:~$</span>{" "}
          <span className="term-cmd">{current.command}</span>
        </p>
        <TerminalOutput key={current.id} text={full} reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
