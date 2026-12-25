import Link from "next/link";
import { ArrowRight, AppWindow, PanelTop, Palette, Waves, Radio, FolderOpen, Download, Sparkles } from "lucide-react";
import { SITE_URL, LAB_COUNT } from "@/content/site";
import { KNOWLEDGE_STATS } from "@/content/knowledge-stats.gen";
import { LESSONS } from "@/content/docs";
import { FAQ_ITEMS } from "@/content/faq";
import { sourceOf } from "@/content/programs";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/disclosure";
import { CodeBlock } from "@/components/code-block";
import { QidExample } from "@/components/qid-example";
import { QidLive } from "@/components/qid-live";
import { JsonLd } from "@/components/json-ld";

const HELLO = sourceOf("apps/hello");
const PARTS = [
  { icon: AppWindow, title: "Windows", text: "An app runs on both desktops of Quin. Save the file and start it, there is nothing to compile.", href: "/learn/easy-basics" },
  { icon: PanelTop, title: "Panels", text: "A shell is a bar, a launcher, widgets and pop-ups in one program that shares its state.", href: "/learn/quinland-panels" },
  { icon: Palette, title: "Colours", text: "Named colours come from the wallpaper, in light and in dark, and change with it.", href: "/reference/colors" },
  { icon: Waves, title: "Motion", text: "Say which properties move, then change them. Springs keep their speed when you change your mind.", href: "/reference/motion" },
  { icon: Radio, title: "Live values", text: "The time, the music, windows, the weather. Use them like your own state and the screen follows.", href: "/reference/desktop" },
  { icon: FolderOpen, title: "Files", text: "Folders that keep themselves up to date, copying in the background, and a way back with undo.", href: "/reference/files" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 lg:px-10 lg:py-16">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", url: SITE_URL, mainEntity: FAQ_ITEMS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />

      <section className="space-y-6">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">Write a window, a panel or a whole desktop</h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          <code className="font-mono text-[0.92em] text-foreground">.qid</code> is the language of Quin OS. A file says what is on the screen and what happens when you use it. Quinland, Quin&apos;s second desktop, is written in it from the bar to the file manager.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg"><Link href="/learn/start-from-zero">Start from zero <ArrowRight className="h-4 w-4" /></Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/quinland">Get into Quinland</Link></Button>
          <Button asChild variant="ghost" size="lg"><Link href="/playground">Playground</Link></Button>
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2" aria-label="A first program">
        <CodeBlock code={HELLO} lang="qid" filename="hello.qid" />
        <div className="qid-dots flex flex-col justify-center gap-3 rounded-lg border border-border bg-card/50 p-4">
          <QidLive source={HELLO} name="hello.qid" />
          <p className="text-center text-[13px] text-muted-foreground">The same file, running here. Press the button.</p>
        </div>
      </section>

      <section className="mt-16 space-y-5">
        <h2 className="text-2xl font-semibold tracking-tight">What is in the language</h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {PARTS.map(({ icon: Icon, title, text, href }) => (
            <Link key={title} href={href} className="group space-y-1.5">
              <span className="flex items-center gap-2 text-[15px] font-semibold tracking-tight"><Icon className="h-4 w-4 text-muted-foreground" /><span className="underline-offset-4 group-hover:underline">{title}</span></span>
              <span className="block text-[13.5px] leading-relaxed text-muted-foreground">{text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
            <Sparkles className="h-4 w-4 text-muted-foreground" />
            Learn faster with any AI
          </h2>
          <p className="max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
            Download one <code className="font-mono text-[0.9em] text-foreground">.md</code> pack ({Math.round(KNOWLEDGE_STATS.complete.bytes / 1024)} KB) containing every tag, logical tag, design property, loop, switch/case pattern, and working example — ready for ChatGPT, Claude, Gemini, or Cursor.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild size="sm">
            <a href="/qid-complete-knowledge.md" download="qid-complete-knowledge.md">
              <Download className="h-3.5 w-3.5" /> Download .md
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/knowledge">Open Knowledge Panel</Link>
          </Button>
        </div>
      </section>

      <section className="mt-16 space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight">A desktop you can read</h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Aurora 1.4.0, the default Quinland theme, is written completely in <code className="font-mono text-[0.92em] text-foreground">.qid</code>. Explore <Link href="/quinland/aurora" className="text-foreground underline decoration-foreground/30 underline-offset-4">Aurora&apos;s gallery and source files</Link>, read <Link href="/quinland" className="text-foreground underline decoration-foreground/30 underline-offset-4">what Quinland is</Link>, or <Link href="/quinland/make-a-theme" className="text-foreground underline decoration-foreground/30 underline-offset-4">make your own theme</Link>.
          </p>
        </div>
        <figure className="overflow-hidden rounded-xl border border-border bg-card/50">
          <Link href="/quinland/aurora" className="block bg-background/60">
            <img
              src="/images/aurora/preview.png"
              alt="Aurora 1.4.0 desktop running on Quinland in Quin OS"
              className="aspect-video w-full object-cover transition-transform duration-200 hover:scale-[1.01]"
            />
          </Link>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-[12px] text-muted-foreground">
            <span>Aurora 1.4.0 running on Quin OS — every bar, widget, and overlay is written in .qid</span>
            <Link href="/quinland/aurora" className="font-medium text-foreground underline underline-offset-4">
              View all screenshots
            </Link>
          </figcaption>
        </figure>
        <QidExample source={sourceOf("shells/bar")} name="bar.qid" demo="shells/bar" />
      </section>

      <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Lessons</h2>
          <ol className="divide-y divide-border">
            {LESSONS.map((d) => (
              <li key={d.slug}><Link href={d.href} className="group flex items-baseline gap-3 py-2.5 text-[14.5px]"><span className="w-4 text-muted-foreground">{d.order}</span><span className="flex-1 underline-offset-4 group-hover:underline">{d.title}</span><span className="text-xs text-muted-foreground">{d.minutes} min</span></Link></li>
            ))}
          </ol>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Algorithms</h2>
          <p className="text-[14.5px] leading-relaxed text-muted-foreground">{LAB_COUNT} data structures and algorithms you can walk through one step at a time, from bubble sort to edit distance. Their code is in .qid, and most of the newer ones are short enough to read in a few minutes.</p>
          <Button asChild variant="outline" size="sm"><Link href="/logic-lab">Open the lab</Link></Button>
        </div>
      </section>

      <section className="mt-16 max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
        <Accordion type="single" collapsible className="rounded-lg border border-border bg-card/50 px-5">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id}><AccordionTrigger>{item.question}</AccordionTrigger><AccordionContent>{item.answer}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
