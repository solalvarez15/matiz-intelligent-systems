import type { BadgeTone } from "@/data/projects";
import { cn } from "@/lib/utils";

const tones: Record<BadgeTone, string> = {
  cyan: "border-cyan/30 bg-linear-to-r from-cyan/15 to-blue/15 text-cyan",
  violet: "border-violet/40 bg-linear-to-r from-violet/20 to-blue/15 text-violet",
  muted: "border-border bg-secondary text-muted-foreground",
};

const dots: Record<BadgeTone, string> = {
  cyan: "bg-cyan",
  violet: "bg-violet",
  muted: "bg-muted-foreground",
};

export function StatusBadge({ tone, children }: { tone: BadgeTone; children: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        tones[tone],
      )}
    >
      <span className={cn("size-1.5 rounded-full", dots[tone])} />
      {children}
    </span>
  );
}
