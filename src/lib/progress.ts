"use client";

import * as React from "react";

const STORAGE_KEY = "qid-lang-completed-stages";

export function useStageProgress() {
  const [completed, setCompleted] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setCompleted(JSON.parse(raw));
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const toggle = React.useCallback((slug: string) => {
    setCompleted((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { completed, toggle, isDone: (slug: string) => completed.includes(slug) };
}
