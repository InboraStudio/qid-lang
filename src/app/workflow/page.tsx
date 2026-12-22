import type { Metadata } from "next";
import { WorkflowPipeline } from "@/components/workflow-pipeline";
import { CLI_COMMANDS } from "@/content/reference";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Compiler & Runtime Workflow",
  description:
    "Step-by-step interactive preview of how QID (.qid) compiles ahead of time through qidc into native C99, links libqid.a, and runs on Quin OS and QuinLand.",
  alternates: { canonical: "/workflow" },
};

export default function WorkflowPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QID Compiler & Runtime Pipeline",
    description: metadata.description,
    url: `${SITE_URL}/workflow`,
  };

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Workflow
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          How QID compiles & runs
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Step through every stage of the pipeline — or press Play to watch a `.qid` file transform into a zero-VM native binary running inside QuinLand.
        </p>
      </header>

      <WorkflowPipeline />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">CLI & Packaging Commands</h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Command</TableHead>
              <TableHead>What it does</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CLI_COMMANDS.map((c) => (
              <TableRow key={c.cmd}>
                <TableCell className="font-mono text-foreground">{c.cmd}</TableCell>
                <TableCell className="text-muted-foreground">{c.purpose}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
