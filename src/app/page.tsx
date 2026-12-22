import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Layers,
  Box,
  Sparkles,
  Terminal,
  Zap,
  Check,
} from "lucide-react";
import { SITE, SITE_URL } from "@/content/site";
import { LEARNING_STAGES } from "@/content/stages";
import { QID_EXAMPLES } from "@/content/examples";
import { FAQ_ITEMS } from "@/content/faq";
import { Button } from "@/components/ui/button";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Separator,
} from "@/components/ui/disclosure";
import { CodeBlock } from "@/components/code-block";
import { QidPreview } from "@/components/qid-preview";
import { WorkflowPipeline } from "@/components/workflow-pipeline";
import { JsonLd } from "@/components/json-ld";

const STYLE_CSS = `layer "QuinLand Bar" {
    role: bar
    anchor: top
    exclusive zone: 36px
    style {
        height: 36px
        display: flex
        direction: row
        align main: between
        background color: #0E1019
    }
    Row {
        for i in 1..6 {
            WsPill(id: "ws_{i}", label: "{i}", on click: { bar_ws({i}); })
        }
    }
}`;

const STYLE_JSX = `window main() {
    string name = "Tony Parker";
    int likes = 0;

    return (
        <window title="Hello QID" bg="#11131C" alignMain="center" alignCross="center">
            <card width="380px" corner="14px" padding="24px" gap="12px" bg="#161824">
                <heading color="#C0CAF5" size="24px">I am {name}.</heading>
                <button bg="#7AA2F7" color="#0D0F14" onClick={likes = likes + 1}>
                    Like {likes}
                </button>
            </card>
        </window>
    );
}`;

const STYLE_HYBRID = `tokens {
    --surface: #121216;
    --border:  #26262e;
    --text:    #ececef;
    --accent:  #93b0cb;
}

.card {
    background: var(--surface);
    border: 1px solid var(--border);
    round: 14px;
    padding: 24px;
    enter: pop;
    animate: 260ms spring;
    hover { border-color: var(--accent); lift: 2px; }
}

window main() {
    int likes = 0;
    return (
        <window title="QID Hybrid">
            <card class="card">
                <heading color="var(--text)">Native C99 UI</heading>
                <button onClick={inc(likes)}>Like {likes}</button>
            </card>
        </window>
    );
}`;

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Build a native app with QID (.qid)",
    description:
      "Write a declarative .qid interface, check it with qidc, inspect generated C99, and compile a native Ring-3 executable.",
    url: SITE_URL,
    step: [
      { "@type": "HowToStep", name: "Author app.qid", text: "Write layout, tokens, state, and markup in a single .qid file." },
      { "@type": "HowToStep", name: "Validate", text: "Run `qidc check app.qid` to verify syntax, tokens, and state bindings." },
      { "@type": "HowToStep", name: "Inspect C99", text: "Run `qidc emit app.qid -o app.gen.c` to view the generated C99 node graph." },
      { "@type": "HowToStep", name: "Build native binary", text: "Run `qidc build app.qid -o app.elf` to link libqid.a into a native executable." },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={howToJsonLd} />

      <section className="space-y-6">
        <Link
          href="/releases"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#6b9e78]" />
          <span>Alpha 2.4 · QID v5 Chill UI Kit &amp; QuinLand · Release Notes →</span>
        </Link>

        <div className="space-y-4">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            The declarative programming & design language for native software.
          </h1>
          <p className="max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
            <strong className="font-medium text-foreground">QID (.qid)</strong> pairs readable styling, design tokens, reactive state, spring motion, and declarative 3D with a zero-overhead ahead-of-time C99 compiler — built by{" "}
            <span className="text-foreground">{SITE.author}</span> for Quin OS and QuinLand.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild size="lg">
            <Link href="/learn/easy-basics">
              Start Learning <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/playground">Open Playground</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/logic-lab">Logic &amp; DSA Lab</Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/reference">Reference</Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
          {[
            { label: "Nodes & Widgets", value: "23 built-in" },
            { label: "Runtime VM", value: "None (C99)" },
            { label: "3D Primitives", value: "8 Z-buffered" },
            { label: "Idle CPU", value: "0% at rest" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card/60 px-3.5 py-3"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
              <div className="mt-1 text-sm font-semibold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <CodeBlock
            code={QID_EXAMPLES[0].source}
            lang="qid"
            filename="hello_hybrid.qid"
            maxHeight="420px"
            showLineNumbers
          />
        </div>
        <div className="lg:col-span-6">
          <QidPreview id="hello" />
        </div>
      </section>

      <Separator className="my-16" />

      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Architecture
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Why developers choose QID
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            A calm, readable authoring experience with the predictability and speed of flat C99 structs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Zero JS VM & Zero VDOM",
              desc: "Compiles ahead of time via qidc into a flat 256-node graph linked directly with libqid.a.",
            },
            {
              icon: Layers,
              title: "Tokens & Responsive @media",
              desc: "Static var(--token), live OS theme.* tokens, bento colSpan grids, and native resize hooks.",
            },
            {
              icon: Sparkles,
              title: "Physics Motion Engine",
              desc: "Nine easing curves including damped springs, staggered entrances, hover lift, and ambient loops.",
            },
            {
              icon: Box,
              title: "Declarative 3D Viewports",
              desc: "Embed lit Z-buffered 3D scenes with orbit camera, wheel zoom, grid, and wireframe — zero GLSL.",
            },
            {
              icon: Terminal,
              title: "Single-File OS Stdlib",
              desc: "File I/O, clipboard, dual timers, notifications, app launching, and workspace control without C glue.",
            },
            {
              icon: Cpu,
              title: "Shell Layers & C FFI",
              desc: "Build bars and daemons via SYS_SHELL_* syscalls and call native C routines with extern fn.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <Card key={feat.title} className="bg-card/60 transition-colors hover:bg-card">
                <CardHeader className="gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-sm">{feat.title}</CardTitle>
                  <CardDescription className="text-xs">{feat.desc}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator className="my-16" />

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Interactive Workflow
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              From .qid source to native ELF binary
            </h2>
          </div>
          <Link
            href="/workflow"
            className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Deep dive pipeline →
          </Link>
        </div>
        <WorkflowPipeline compact />
      </section>

      <Separator className="my-16" />

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Curriculum
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Learn QID from Easy to Expert
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              Six structured, hands-on stages covering every corner of the language with live demos and emitted C99 output.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/learn">View full map</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {LEARNING_STAGES.map((stage) => (
            <Link
              key={stage.slug}
              href={`/learn/${stage.slug}`}
              className="group rounded-lg border border-border bg-card/60 p-5 transition-colors hover:border-foreground/20 hover:bg-card"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Stage 0{stage.number} · {stage.duration}
                </span>
                <Badge variant={levelBadgeVariant(stage.level)}>{stage.level}</Badge>
              </div>
              <h3 className="mt-2.5 text-[15px] font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {stage.concepts.slice(0, 4).map((c) => (
                  <span
                    key={c}
                    className="rounded border border-border/80 bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Syntax
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Three syntax styles, one compiler
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Pick the style that fits the task. Every form compiles through qidc to the exact same native node graph.
          </p>
        </div>

        <Tabs defaultValue="hybrid">
          <TabsList>
            <TabsTrigger value="hybrid">Hybrid .class + JSX (Recommended)</TabsTrigger>
            <TabsTrigger value="jsx">JSX / React Style</TabsTrigger>
            <TabsTrigger value="css">CSS-Block (Shell)</TabsTrigger>
          </TabsList>
          <TabsContent value="hybrid">
            <CodeBlock code={STYLE_HYBRID} lang="qid" filename="app_hybrid.qid" showLineNumbers />
          </TabsContent>
          <TabsContent value="jsx">
            <CodeBlock code={STYLE_JSX} lang="qid" filename="tony.qid" showLineNumbers />
          </TabsContent>
          <TabsContent value="css">
            <CodeBlock code={STYLE_CSS} lang="qid" filename="bar.qid" showLineNumbers />
          </TabsContent>
        </Tabs>
      </section>

      <Separator className="my-16" />

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Built-in 3D Studio
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Interactive 3D without shaders
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Try dragging inside the live canvas, scrolling to zoom, or toggling Wireframe and Grid — modeled directly from{" "}
            <code className="font-mono text-xs text-foreground">examples/qid-demo/scene3d.qid</code>.
          </p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            {[
              "8 primitives: cube, sphere, pyramid, cone, cylinder, torus, diamond, plane",
              "Near-plane clipping & Z-buffered software rasterizer in qid_3d.c",
              "Declarative pos, rot, spin, metal, and orbit flags",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8fb89a]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="sm">
            <Link href="/learn/declarative-3d">Read 3D guide →</Link>
          </Button>
        </div>
        <div className="lg:col-span-7">
          <QidPreview id="scene3d" />
        </div>
      </section>

      <Separator className="my-16" />

      <section className="max-w-3xl space-y-5">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            FAQ
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="rounded-lg border border-border bg-card/50 px-5">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
