import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide transition-colors border",
  {
    variants: {
      variant: {
        default: "bg-secondary text-foreground border-border",
        muted: "bg-transparent text-muted-foreground border-border/80",
        subtle: "bg-accent/70 text-foreground/85 border-transparent",
        easy: "bg-emerald-500/10 text-emerald-700 border-emerald-600/25 dark:bg-[#161f19] dark:text-[#8fb89a] dark:border-[#2a3b2f]",
        medium: "bg-sky-500/10 text-sky-800 border-sky-600/25 dark:bg-[#161b24] dark:text-[#93b0cb] dark:border-[#283344]",
        hard: "bg-amber-500/10 text-amber-800 border-amber-600/25 dark:bg-[#201b14] dark:text-[#c9ab78] dark:border-[#3b3123]",
        expert: "bg-zinc-900/5 text-zinc-800 border-zinc-400/30 dark:bg-[#1a181e] dark:text-[#c7bfd4] dark:border-[#322d3b]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export function levelBadgeVariant(level: string): BadgeProps["variant"] {
  if (level === "Easy") return "easy";
  if (level === "Medium" || level === "Medium+") return "medium";
  if (level === "Hard" || level === "Hard+") return "hard";
  return "expert";
}
