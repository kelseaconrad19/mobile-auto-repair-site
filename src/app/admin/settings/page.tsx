import { updateAdminSettings } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Admin Settings"
};

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();
  const { data: serviceAreaData } = await supabase.from("service_areas").select("*").order("city");
  const { data: serviceCategoryData } = await supabase.from("service_categories").select("*").order("name");
  const serviceAreas = serviceAreaData ?? [];
  const serviceCategories = serviceCategoryData ?? [];

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Settings</h1>
        <p className="mt-2 text-muted-foreground">Tune Phase 1 service areas and service category defaults.</p>
      </div>

      <section className="grid gap-4">
        <h2 className="text-xl font-bold text-primary">Service Areas</h2>
        {serviceAreas.map((area) => (
          <form key={area.id} action={updateAdminSettings} className="grid gap-3 rounded-lg border bg-card p-5 md:grid-cols-5 md:items-end">
            <input type="hidden" name="kind" value="service_area" />
            <input type="hidden" name="id" value={area.id} />
            <div>
              <Label>City</Label>
              <p className="mt-3 text-sm font-semibold">{area.city}</p>
            </div>
            <div>
              <Label htmlFor={`zone-${area.id}`}>Zone</Label>
              <Select id={`zone-${area.id}`} name="zone" defaultValue={area.zone}>
                <option value="zone_1">Zone 1</option>
                <option value="zone_2">Zone 2</option>
                <option value="zone_3">Zone 3</option>
                <option value="unknown">Unknown</option>
              </Select>
            </div>
            <MoneyInput id={`travel-${area.id}`} name="travelFee" label="Travel fee" cents={area.travel_fee_cents} />
            <MoneyInput id={`minimum-${area.id}`} name="minimumJobTotal" label="Minimum" cents={area.minimum_job_total_cents} />
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="active" defaultChecked={area.active} />
                Active
              </label>
              <Button type="submit" size="sm">
                Save
              </Button>
            </div>
          </form>
        ))}
      </section>

      <section className="mt-10 grid gap-4">
        <h2 className="text-xl font-bold text-primary">Service Categories</h2>
        {serviceCategories.map((service) => (
          <form key={service.id} action={updateAdminSettings} className="grid gap-3 rounded-lg border bg-card p-5">
            <input type="hidden" name="kind" value="service_category" />
            <input type="hidden" name="id" value={service.id} />
            <div className="grid gap-3 md:grid-cols-4">
              <div>
                <Label>Service</Label>
                <p className="mt-3 text-sm font-semibold">{service.name}</p>
              </div>
              <div>
                <Label htmlFor={`scope-${service.id}`}>Scope</Label>
                <Select id={`scope-${service.id}`} name="scopeTier" defaultValue={service.scope_tier}>
                  <option value="advertise">Advertise</option>
                  <option value="case_by_case">Case by case</option>
                  <option value="future">Future</option>
                  <option value="out_of_scope">Out of scope</option>
                </Select>
              </div>
              <MoneyInput id={`price-${service.id}`} name="startingPrice" label="Starting price" cents={service.starting_price_cents} />
              <div className="flex flex-wrap items-end gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="phase1Enabled" defaultChecked={service.phase1_enabled} />
                  Phase 1
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="requiresAlignmentAck" defaultChecked={service.requires_alignment_ack} />
                  Alignment ack
                </label>
              </div>
            </div>
            <div>
              <Label htmlFor={`note-${service.id}`}>Pricing note</Label>
              <Textarea id={`note-${service.id}`} name="pricingNote" defaultValue={service.pricing_note ?? ""} />
            </div>
            <Button type="submit" className="w-fit">
              Save Service
            </Button>
          </form>
        ))}
      </section>
    </AdminShell>
  );
}

function MoneyInput({ id, name, label, cents }: { id: string; name: string; label: string; cents: number | null }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={name} defaultValue={typeof cents === "number" ? (cents / 100).toFixed(2) : ""} inputMode="decimal" />
    </div>
  );
}
