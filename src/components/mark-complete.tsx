"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStageProgress } from "@/lib/progress";

export function MarkComplete({ slug }: { slug: string }) {
  const { isDone, toggle } = useStageProgress();
  const done = isDone(slug);
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">{done ? "You have finished this lesson." : "Finished? Your progress is kept in this browser."}</p>
      <Button variant={done ? "secondary" : "default"} size="sm" onClick={() => toggle(slug)}>
        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
        {done ? "Done" : "Mark as done"}
      </Button>
    </div>
  );
}
