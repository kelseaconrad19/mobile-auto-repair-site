import { MapPin } from "lucide-react";

export function ServiceAreaNotice() {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <div className="flex gap-3">
        <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-primary">Searcy, Beebe, and nearby towns</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Core work happens around Searcy and Beebe. Nearby towns may include a travel fee, and farther jobs are usually best when bundled with more than one service.
          </p>
        </div>
      </div>
    </div>
  );
}
