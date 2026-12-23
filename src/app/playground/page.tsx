import type { Metadata } from "next";
import { PlaygroundView } from "@/components/playground-view";

export const metadata: Metadata = {
  title: "Playground",
  description: "Write .qid in the browser and see it run. It is the real engine from Quin OS, with the same mistakes and suggestions.",
  alternates: { canonical: "/playground" },
};

export default async function PlaygroundPage({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const { demo } = await searchParams;
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-5 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Playground</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">Change the text, and the program follows. This is the real engine from Quin OS, running in your browser.</p>
      </header>
      <PlaygroundView key={demo ?? ""} demo={demo} />
    </div>
  );
}
