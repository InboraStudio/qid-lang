"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  lang?: "qid" | "c" | "bash" | "text";
  filename?: string;
  maxHeight?: string;
  className?: string;
  showLineNumbers?: boolean;
}

const QID_KEYWORDS = new Set([
  "window", "layer", "component", "tokens", "import", "extern", "fn",
  "action", "onStart", "every", "watch", "onKey", "onTick", "return",
  "if", "else", "for", "in", "int", "string", "text", "bool", "float",
  "double", "color", "void", "list", "derived", "computed", "true", "false",
  "hover", "active", "when", "media", "and", "or", "not",
]);

const C_KEYWORDS = new Set([
  "static", "const", "void", "int", "int32_t", "uint8_t", "uint32_t",
  "char", "float", "double", "return", "if", "else", "for", "while",
  "extern", "sizeof", "typedef", "struct",
]);

function highlightLine(line: string, lang: string): React.ReactNode[] {
  if (lang === "text") return [line];
  if (lang === "bash") {
    const trimmed = line.trimStart();
    if (trimmed.startsWith("#")) {
      return [<span key="c" className="tok-cmt">{line}</span>];
    }
    if (trimmed.startsWith("$")) {
      const idx = line.indexOf("$");
      return [
        <span key="p" className="tok-punc">{line.slice(0, idx + 1)}</span>,
        <span key="cmd" className="tok-kw">{line.slice(idx + 1)}</span>,
      ];
    }
    return [<span key="o" className="tok-attr">{line}</span>];
  }

  const tokens: React.ReactNode[] = [];
  const re =
    /(\/\/.*$|\/\*.*?\*\/|"(?:\\.|[^"])*"|\B#[0-9a-fA-F]{3,8}\b|@[a-zA-Z-]+|--[a-zA-Z0-9-]+|<\/?[a-zA-Z][a-zA-Z0-9]*|\b\d+(?:\.\d+)?(?:px|ms|s|deg|%)?\b|\b[a-zA-Z_][a-zA-Z0-9_-]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = re.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const val = match[0];
    let cls = "";

    if (val.startsWith("//") || val.startsWith("/*")) cls = "tok-cmt";
    else if (val.startsWith('"')) cls = "tok-str";
    else if (val.startsWith("#")) cls = "tok-hex";
    else if (val.startsWith("@")) cls = "tok-kw";
    else if (val.startsWith("--")) cls = "tok-var";
    else if (val.startsWith("<")) cls = "tok-tag";
    else if (/^\d/.test(val)) cls = "tok-num";
    else if (lang === "c" && C_KEYWORDS.has(val)) cls = "tok-kw";
    else if (lang === "qid" && QID_KEYWORDS.has(val)) cls = "tok-kw";
    else if (line.slice(match.index + val.length).startsWith(":")) cls = "tok-prop";

    if (cls) {
      tokens.push(
        <span key={k++} className={cls}>
          {val}
        </span>
      );
    } else {
      tokens.push(val);
    }
    lastIndex = re.lastIndex;
  }
  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }
  return tokens;
}

export function CodeBlock({
  code,
  lang = "qid",
  filename,
  maxHeight,
  className,
  showLineNumbers = false,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(filename ? `Copied ${filename}` : "Copied snippet");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Could not access clipboard");
    }
  };

  const lines = code.replace(/\n$/, "").split("\n");

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border bg-[#f6f5f2] text-[#27272a] dark:bg-[#09090b] dark:text-[#d4d4d8]",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border/80 bg-[#efede8] px-3.5 py-2 dark:bg-[#0d0d10]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            {filename || lang}
          </span>
          {filename && (
            <span className="rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:bg-white/[0.04]">
              {lang}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="inline-flex h-6 items-center gap-1 rounded px-2 font-mono text-[10px] text-zinc-600 transition-colors hover:bg-black/[0.06] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#2f6841] dark:text-[#8fb89a]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <div
        className="overflow-auto p-3.5 font-mono text-[12px] leading-[1.65]"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <pre className="m-0">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="table-row">
                {showLineNumbers && (
                  <span className="table-cell select-none pr-4 text-right text-[11px] text-zinc-400 dark:text-zinc-600">
                    {i + 1}
                  </span>
                )}
                <span className="table-cell whitespace-pre">
                  {highlightLine(line, lang)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
