"use client";

import * as React from "react";
import { Search } from "lucide-react";

/** Names and what they mean, one under the other. A long list can be searched. */
export function NameList({ rows }: { rows: [string, string][] }) {
  const [q, setQ] = React.useState("");
  const shown = q ? rows.filter((r) => r.join(" ").toLowerCase().includes(q.toLowerCase())) : rows;
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card/40">
      {rows.length > 14 && (
        <label className="flex items-center gap-2 border-b border-border px-3.5 py-2">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search these ${rows.length}`} aria-label="Search this list" className="w-full bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none" />
        </label>
      )}
      <dl className="divide-y divide-border">
        {shown.map(([name, what]) => (
          <div key={name} className="grid grid-cols-1 gap-x-5 gap-y-0.5 px-3.5 py-2 sm:grid-cols-[minmax(150px,230px)_1fr]">
            <dt className="break-words font-mono text-[12.5px] leading-relaxed text-foreground">{name}</dt>
            <dd className="text-[13px] leading-relaxed text-muted-foreground">
              {what.split(/(`[^`]+`)/).map((t, i) => (t.startsWith("`") ? <code key={i} className="font-mono text-[12px] text-foreground/85">{t.slice(1, -1)}</code> : t))}
            </dd>
          </div>
        ))}
        {shown.length === 0 && <p className="px-3.5 py-4 text-xs text-muted-foreground">Nothing here matches &quot;{q}&quot;.</p>}
      </dl>
    </div>
  );
}
