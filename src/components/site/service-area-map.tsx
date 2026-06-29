import Image from "next/image";
import { cn } from "@/lib/utils";

export function ServiceAreaMap({ className }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-[#D7DCE1] bg-white shadow-[0_18px_42px_rgba(23,50,77,.14)]", className)}>
      <div className="relative aspect-[14/9] min-h-[320px] bg-secondary">
        <Image
          src="/images/central-arkansas-service-map.png"
          alt="Static map of Central Arkansas showing Dino's Mobile Auto Repair core, nearby, and extended service zones"
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
