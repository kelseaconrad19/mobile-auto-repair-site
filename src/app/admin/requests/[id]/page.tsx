import Image from "next/image";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { InternalNoteForm, ManualQuoteForm, StatusUpdateForm } from "@/components/admin/admin-forms";
import { StatusBadge } from "@/components/admin/status-badge";
import { requireAdmin } from "@/lib/admin";
import { formatCurrency } from "@/lib/utils";

export const metadata = {
  title: "Quote Request Detail"
};

export const dynamic = "force-dynamic";

export default async function AdminRequestDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: requestData } = await supabase
    .from("quote_requests")
    .select("*,customers(*),vehicles(*),service_categories(*),service_areas(*),quote_media(*),internal_notes(*),manual_quotes(*)")
    .eq("id", id)
    .single();
  const request = requestData as AdminRequest | null;

  if (!request) {
    return (
      <AdminShell>
        <p>Request not found.</p>
      </AdminShell>
    );
  }

  const media = await Promise.all(
    (request.quote_media ?? []).map(async (item) => {
      const { data } = await supabase.storage.from(item.storage_bucket).createSignedUrl(item.storage_path, 60 * 30);
      return { ...item, signedUrl: data?.signedUrl ?? null };
    })
  );
  const customer = firstRelation(request.customers);
  const vehicle = firstRelation(request.vehicles);
  const service = firstRelation(request.service_categories);

  return (
    <AdminShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <Link href="/admin/requests" className="text-sm font-semibold text-muted-foreground hover:text-primary">
            Back to requests
          </Link>
          <h1 className="mt-2 text-3xl font-bold text-primary">{customer?.name ?? "Quote Request"}</h1>
          <p className="mt-1 text-muted-foreground">
            {vehicle?.year} {vehicle?.make} {vehicle?.model} · {service?.name}
          </p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      {request.risk_flags.length > 0 ? (
        <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4">
          <h2 className="font-bold text-destructive">Risk flags</h2>
          <p className="mt-2 text-sm text-destructive">{request.risk_flags.join(", ")}</p>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-6">
          <Section title="Admin Summary">
            <pre className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{request.admin_summary}</pre>
          </Section>

          <div className="grid gap-4 md:grid-cols-2">
            <Section title="Customer">
              <Info label="Name" value={customer?.name} />
              <Info label="Phone" value={customer?.phone} />
              <Info label="Email" value={customer?.email} />
              <Link href={`/admin/customers/${request.customer_id}`} className="mt-3 inline-block text-sm font-semibold text-accent">
                View customer history
              </Link>
            </Section>
            <Section title="Vehicle">
              <Info label="Vehicle" value={vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : null} />
              <Info label="Engine" value={vehicle?.engine_size} />
              <Info label="Mileage" value={vehicle?.mileage?.toString()} />
              <Info label="VIN" value={vehicle?.vin} />
              <Info label="Runs/drives" value={vehicle?.runs_drives} />
            </Section>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Section title="Location & Access">
              <Info label="City" value={request.city} />
              <Info label="Address" value={request.service_address} />
              <Info label="Location type" value={request.location_type} />
              <Info label="Permission" value={request.permission_to_work} />
              <Info label="Flat safe surface" value={request.flat_safe_surface} />
              <Info label="Enough room" value={request.enough_space} />
            </Section>
            <Section title="Service">
              <Info label="Requested" value={service?.name} />
              <Info label="Parts purchased" value={request.parts_already_purchased ? "Yes" : "No"} />
              <Info label="Customer parts" value={request.customer_parts_details} />
              <Info label="Urgency" value={request.urgency} />
              <Info label="Preferred windows" value={request.preferred_windows} />
              <Info label="Warning lights" value={request.warning_lights?.join(", ")} />
            </Section>
          </div>

          <Section title="Customer Notes">
            <p className="text-sm leading-6 text-muted-foreground">{request.symptoms || "No symptom notes provided."}</p>
          </Section>

          <Section title="Photos">
            {media.length === 0 ? (
              <p className="text-sm text-muted-foreground">No photos uploaded.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {media.map((item) =>
                  item.signedUrl ? (
                    <a key={item.id} href={item.signedUrl} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-md border bg-secondary">
                      <Image src={item.signedUrl} alt={item.file_name} width={640} height={480} className="h-48 w-full object-cover" />
                    </a>
                  ) : null
                )}
              </div>
            )}
          </Section>

          <Section title="Internal Notes">
            <div className="grid gap-3">
              {(request.internal_notes ?? []).length === 0 ? <p className="text-sm text-muted-foreground">No notes yet.</p> : null}
              {(request.internal_notes ?? []).map((note) => (
                <div key={note.id} className="rounded-md bg-secondary p-3 text-sm">
                  <p>{note.note}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(note.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Manual Quotes">
            {(request.manual_quotes ?? []).length === 0 ? <p className="text-sm text-muted-foreground">No manual quote saved yet.</p> : null}
            <div className="grid gap-3">
              {(request.manual_quotes ?? []).map((quote) => (
                <div key={quote.id} className="rounded-md bg-secondary p-3 text-sm">
                  <p className="font-bold text-primary">{formatCurrency(quote.total_cents)}</p>
                  <p className="mt-1 text-muted-foreground">{quote.customer_message}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        <aside className="grid content-start gap-4">
          <StatusUpdateForm quoteRequestId={request.id} currentStatus={request.status} />
          <ManualQuoteForm quoteRequestId={request.id} />
          <InternalNoteForm quoteRequestId={request.id} />
        </aside>
      </div>
    </AdminShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border bg-card p-5">
      <h2 className="mb-4 text-lg font-bold text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="border-b py-2 last:border-b-0">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm">{value || "Not provided"}</p>
    </div>
  );
}

type Relation<T> = T | T[] | null;

type AdminRequest = {
  id: string;
  customer_id: string;
  status: string;
  city: string;
  service_address: string | null;
  location_type: string;
  permission_to_work: string;
  flat_safe_surface: string;
  enough_space: string | null;
  parts_already_purchased: boolean;
  customer_parts_details: string | null;
  symptoms: string | null;
  warning_lights: string[];
  urgency: string;
  preferred_windows: string | null;
  risk_flags: string[];
  admin_summary: string | null;
  customers: Relation<{ name: string; phone: string; email: string | null }>;
  vehicles: Relation<{ year: number; make: string; model: string; engine_size: string | null; mileage: number | null; vin: string | null; runs_drives: string }>;
  service_categories: Relation<{ name: string }>;
  quote_media: { id: string; storage_bucket: string; storage_path: string; file_name: string }[];
  internal_notes: { id: string; note: string; created_at: string }[];
  manual_quotes: { id: string; total_cents: number | null; customer_message: string | null }[];
};

function firstRelation<T>(value: Relation<T>) {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}
