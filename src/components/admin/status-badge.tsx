import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  new: "bg-accent/12 text-accent",
  reviewing: "bg-primary/10 text-primary",
  needs_info: "bg-destructive/10 text-destructive",
  quoted: "bg-blue-100 text-blue-800",
  accepted: "bg-green-100 text-green-800",
  declined: "bg-zinc-200 text-zinc-700",
  archived: "bg-zinc-100 text-zinc-500"
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide", styles[status] ?? styles.new)}>{status.replace("_", " ")}</span>;
}
