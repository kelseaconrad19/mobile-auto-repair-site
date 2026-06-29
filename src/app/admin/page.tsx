import { AdminShell } from "@/components/admin/admin-shell";
import { RequestTable } from "@/components/admin/request-table";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Admin Dashboard"
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();
  const { data: requestData } = await supabase
    .from("quote_requests")
    .select("id,status,city,risk_flags,created_at,customers(name,phone),vehicles(year,make,model),service_categories(name)")
    .order("created_at", { ascending: false })
    .limit(8);
  const requests = requestData ?? [];

  const counts = {
    new: requests.filter((request) => request.status === "new").length,
    needsInfo: requests.filter((request) => request.status === "needs_info").length,
    quoted: requests.filter((request) => request.status === "quoted").length,
    accepted: requests.filter((request) => request.status === "accepted").length,
    declined: requests.filter((request) => request.status === "declined").length
  };

  const flagged = requests.filter((request) => request.risk_flags.length > 0).length;

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Review incoming quote requests before texting, quoting, or scheduling manually.</p>
      </div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <Metric label="New" value={counts.new} />
        <Metric label="Needs Info" value={counts.needsInfo} />
        <Metric label="Quoted" value={counts.quoted} />
        <Metric label="Accepted" value={counts.accepted} />
        <Metric label="Declined" value={counts.declined} />
        <Metric label="Flagged" value={flagged} />
      </div>
      <h2 className="mb-3 text-lg font-bold text-primary">Recent Requests</h2>
      <RequestTable requests={requests} />
    </AdminShell>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-bold text-primary">{value}</p>
    </div>
  );
}
