import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { RequestTable } from "@/components/admin/request-table";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Customer"
};

export const dynamic = "force-dynamic";

export default async function AdminCustomerPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: customer } = await supabase.from("customers").select("*").eq("id", id).single();
  const { data: vehicleData } = await supabase.from("vehicles").select("*").eq("customer_id", id).order("created_at", { ascending: false });
  const { data: requestData } = await supabase
    .from("quote_requests")
    .select("id,status,city,risk_flags,created_at,customers(name,phone),vehicles(year,make,model),service_categories(name)")
    .eq("customer_id", id)
    .order("created_at", { ascending: false });
  const vehicles = vehicleData ?? [];
  const requests = requestData ?? [];

  return (
    <AdminShell>
      <Link href="/admin/requests" className="text-sm font-semibold text-muted-foreground hover:text-primary">
        Back to requests
      </Link>
      <h1 className="mt-2 text-3xl font-bold text-primary">{customer?.name ?? "Customer"}</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-bold text-primary">Contact</h2>
          <p className="mt-3 text-sm">{customer?.phone}</p>
          <p className="mt-1 text-sm text-muted-foreground">{customer?.email || "No email"}</p>
        </section>
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-bold text-primary">Vehicles</h2>
          <div className="mt-3 grid gap-2">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="rounded-md bg-secondary p-3 text-sm">
                <p className="font-semibold">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </p>
                <p className="text-muted-foreground">{vehicle.vin || "No VIN"}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <h2 className="mb-3 mt-8 text-lg font-bold text-primary">Quote History</h2>
      <RequestTable requests={requests} />
    </AdminShell>
  );
}
