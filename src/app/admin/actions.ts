"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { createSupabaseServerClient } from "@/lib/supabase";
import { manualQuoteSchema, noteSchema, statusSchema } from "@/lib/validation";

function dollarsToCents(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  return Math.round(Number(value) * 100);
}

export async function loginAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=1");

  redirect("/admin");
}

export async function logoutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateQuoteRequestStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const values = statusSchema.parse({
    quoteRequestId: formData.get("quoteRequestId"),
    status: formData.get("status"),
    customerMessage: formData.get("customerMessage")
  });

  const { error } = await supabase.from("quote_requests").update({ status: values.status }).eq("id", values.quoteRequestId);
  if (error) throw error;

  if (values.customerMessage?.trim()) {
    await supabase.from("internal_notes").insert({
      quote_request_id: values.quoteRequestId,
      note: `Customer message draft: ${values.customerMessage.trim()}`
    });
  }

  revalidatePath("/admin");
  revalidatePath("/admin/requests");
  revalidatePath(`/admin/requests/${values.quoteRequestId}`);
}

export async function addInternalNote(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const values = noteSchema.parse({
    quoteRequestId: formData.get("quoteRequestId"),
    note: formData.get("note")
  });

  const { error } = await supabase.from("internal_notes").insert({
    quote_request_id: values.quoteRequestId,
    admin_user_id: user.id,
    note: values.note
  });
  if (error) throw error;

  revalidatePath(`/admin/requests/${values.quoteRequestId}`);
}

export async function updateManualQuote(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const values = manualQuoteSchema.parse({
    quoteRequestId: formData.get("quoteRequestId"),
    laborCents: dollarsToCents(formData.get("labor")),
    partsCents: dollarsToCents(formData.get("parts")),
    travelFeeCents: dollarsToCents(formData.get("travelFee")),
    shopFeeCents: dollarsToCents(formData.get("shopFee")),
    disposalFeeCents: dollarsToCents(formData.get("disposalFee")),
    taxCents: dollarsToCents(formData.get("tax")),
    totalCents: dollarsToCents(formData.get("total")),
    customerMessage: formData.get("customerMessage"),
    internalBreakdown: formData.get("internalBreakdown")
  });

  const { error } = await supabase.from("manual_quotes").insert({
    quote_request_id: values.quoteRequestId,
    labor_cents: values.laborCents,
    parts_cents: values.partsCents,
    travel_fee_cents: values.travelFeeCents,
    shop_fee_cents: values.shopFeeCents,
    disposal_fee_cents: values.disposalFeeCents,
    tax_cents: values.taxCents,
    total_cents: values.totalCents,
    customer_message: values.customerMessage,
    internal_breakdown: values.internalBreakdown ? { notes: values.internalBreakdown } : null,
    created_by: user.id
  });

  if (error) throw error;

  await supabase.from("quote_requests").update({ status: "quoted" }).eq("id", values.quoteRequestId);
  revalidatePath(`/admin/requests/${values.quoteRequestId}`);
  revalidatePath("/admin");
}

export async function updateAdminSettings(formData: FormData) {
  const { supabase } = await requireAdmin();
  const kind = String(formData.get("kind"));

  if (kind === "service_area") {
    const { error } = await supabase
      .from("service_areas")
      .update({
        zone: formData.get("zone") as "zone_1" | "zone_2" | "zone_3" | "unknown",
        travel_fee_cents: dollarsToCents(formData.get("travelFee")) ?? 0,
        minimum_job_total_cents: dollarsToCents(formData.get("minimumJobTotal")) ?? 0,
        active: formData.get("active") === "on"
      })
      .eq("id", String(formData.get("id")));
    if (error) throw error;
  }

  if (kind === "service_category") {
    const { error } = await supabase
      .from("service_categories")
      .update({
        phase1_enabled: formData.get("phase1Enabled") === "on",
        scope_tier: formData.get("scopeTier") as "advertise" | "case_by_case" | "future" | "out_of_scope",
        starting_price_cents: dollarsToCents(formData.get("startingPrice")) ?? null,
        pricing_note: String(formData.get("pricingNote") ?? ""),
        requires_alignment_ack: formData.get("requiresAlignmentAck") === "on"
      })
      .eq("id", String(formData.get("id")));
    if (error) throw error;
  }

  revalidatePath("/admin/settings");
}
