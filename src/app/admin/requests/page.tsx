import { AdminShell } from "@/components/admin/admin-shell";
import { RequestTable } from "@/components/admin/request-table";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Quote Requests"
};

export const dynamic = "force-dynamic";

export default async function AdminRequestsPage({
  searchParams
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;
  let query = supabase
    .from("quote_requests")
    .select("id,status,city,risk_flags,created_at,customers(name,phone),vehicles(year,make,model),service_categories(name)")
    .order("created_at", { ascending: false });

  if (params.status) query = query.eq("status", params.status);

  const { data: requestData } = await query;
  const requests = requestData ?? [];

  return (
    <AdminShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary">Quote Requests</h1>
          <p className="mt-2 text-muted-foreground">Filter and open each request for manual review.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          {["new", "reviewing", "needs_info", "quoted", "accepted", "declined", "archived"].map((status) => (
            <a key={status} href={`/admin/requests?status=${status}`} className="rounded-md border bg-card px-3 py-2 font-semibold text-muted-foreground hover:text-primary">
              {status.replace("_", " ")}
            </a>
          ))}
        </div>
      </div>
      <RequestTable requests={requests} />
    </AdminShell>
  );
}
