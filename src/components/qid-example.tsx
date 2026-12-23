"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { QidLive } from "@/components/qid-live";
import { pack } from "@/lib/share";

/** A program that runs, with its text below it. */
export function QidExample({ source, name, files, demo }: { source: string; name: string; files?: Record<string, string>; demo?: string }) {
  const [said, setSaid] = React.useState("");
  const href = demo ? `/playground?demo=${demo}` : `/playground#code=${pack(source)}`;
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card/50">
      <div className="qid-dots p-3 sm:p-4">
        <QidLive source={source} name={name} files={files} width={820} height={460} onSay={setSaid} />
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-border px-3.5 py-2 text-[12px] text-muted-foreground">
        <span className="truncate font-mono text-[11px]">{said || "Running. Try it."}</span>
        <Link href={href} className="inline-flex shrink-0 items-center gap-1 hover:text-foreground">
          Change it in the playground <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </figcaption>
      <CodeBlock code={source} lang="qid" filename={name} maxHeight="440px" className="rounded-none border-x-0 border-b-0" />
    </figure>
  );
}
