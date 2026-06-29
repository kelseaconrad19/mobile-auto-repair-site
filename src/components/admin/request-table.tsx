import Link from "next/link";
import { StatusBadge } from "@/components/admin/status-badge";

type RequestRow = {
  id: string;
  status: string;
  city: string;
  risk_flags: string[];
  created_at: string;
  customers?: { name: string; phone: string } | { name: string; phone: string }[] | null;
  vehicles?: { year: number; make: string; model: string } | { year: number; make: string; model: string }[] | null;
  service_categories?: { name: string } | { name: string }[] | null;
};

export function RequestTable({ requests }: { requests: RequestRow[] }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="grid grid-cols-6 bg-primary px-4 py-3 text-xs font-bold uppercase tracking-wide text-primary-foreground">
        <span>Customer</span>
        <span>Vehicle</span>
        <span>Service</span>
        <span>City</span>
        <span>Status</span>
        <span>Flags</span>
      </div>
      {requests.length === 0 ? (
        <p className="p-5 text-sm text-muted-foreground">No quote requests yet.</p>
      ) : (
        requests.map((request) => {
          const customer = firstRelation(request.customers);
          const vehicle = firstRelation(request.vehicles);
          const service = firstRelation(request.service_categories);

          return (
            <Link key={request.id} href={`/admin/requests/${request.id}`} className="grid grid-cols-1 gap-2 border-t px-4 py-4 text-sm hover:bg-secondary/70 sm:grid-cols-6">
            <span className="font-semibold text-primary">{customer?.name ?? "Unknown"}</span>
            <span>
              {vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : "Unknown"}
            </span>
            <span>{service?.name ?? "Unknown"}</span>
            <span>{request.city}</span>
            <span>
              <StatusBadge status={request.status} />
            </span>
            <span className="text-xs text-muted-foreground">{request.risk_flags?.length ? request.risk_flags.join(", ") : "None"}</span>
          </Link>
          );
        })
      )}
    </div>
  );
}

function firstRelation<T>(value: T | T[] | null | undefined) {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}
