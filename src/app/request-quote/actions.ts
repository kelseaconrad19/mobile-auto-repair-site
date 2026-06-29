"use server";

import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { sendQuoteNotification } from "@/lib/email";
import { buildAdminSummary, computeRiskFlags } from "@/lib/risk";
import { getServiceArea } from "@/lib/risk";
import { createSupabaseAdminClient, hasSupabaseAdminConfig } from "@/lib/supabase";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/validation";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/heic"]);
const maxFileSize = 10 * 1024 * 1024;
const maxFiles = 6;

function boolFromForm(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "true" || value === "on";
}

function optionalString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function sanitizeFileName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "photo";
}

function parseQuoteForm(formData: FormData): QuoteFormValues {
  return quoteFormSchema.parse({
    name: optionalString(formData, "name") ?? "",
    phone: optionalString(formData, "phone") ?? "",
    email: optionalString(formData, "email") ?? "",
    consentToContact: boolFromForm(formData, "consentToContact"),
    vehicleYear: optionalString(formData, "vehicleYear") ?? "",
    make: optionalString(formData, "make") ?? "",
    model: optionalString(formData, "model") ?? "",
    engineSize: optionalString(formData, "engineSize"),
    mileage: optionalString(formData, "mileage") ?? "",
    vin: optionalString(formData, "vin"),
    runsDrives: optionalString(formData, "runsDrives"),
    city: optionalString(formData, "city"),
    serviceAddress: optionalString(formData, "serviceAddress"),
    locationType: optionalString(formData, "locationType"),
    permissionToWork: optionalString(formData, "permissionToWork"),
    flatSafeSurface: optionalString(formData, "flatSafeSurface"),
    enoughSpace: optionalString(formData, "enoughSpace") ?? "",
    serviceNeeded: optionalString(formData, "serviceNeeded"),
    symptoms: optionalString(formData, "symptoms"),
    warningLights: formData.getAll("warningLights").filter((value): value is string => typeof value === "string"),
    partsAlreadyPurchased: boolFromForm(formData, "partsAlreadyPurchased"),
    customerPartsDetails: optionalString(formData, "customerPartsDetails"),
    recentRepairs: optionalString(formData, "recentRepairs"),
    urgency: optionalString(formData, "urgency") ?? "normal",
    preferredWindows: optionalString(formData, "preferredWindows"),
    quoteAcknowledged: boolFromForm(formData, "quoteAcknowledged"),
    notBookingAcknowledged: boolFromForm(formData, "notBookingAcknowledged"),
    alignmentAcknowledged: boolFromForm(formData, "alignmentAcknowledged")
  });
}

export async function submitQuoteRequest(formData: FormData) {
  if (!hasSupabaseAdminConfig()) {
    redirect("/request-quote?error=configuration");
  }

  const values = parseQuoteForm(formData);
  const photos = formData
    .getAll("photos")
    .filter((file): file is File => file instanceof File && file.size > 0)
    .slice(0, maxFiles);

  for (const file of photos) {
    if (!allowedImageTypes.has(file.type)) {
      throw new Error("Only JPEG, PNG, WEBP, and HEIC images are supported in Phase 1.");
    }
    if (file.size > maxFileSize) {
      throw new Error("Each photo must be 10 MB or smaller.");
    }
  }

  const supabase = createSupabaseAdminClient();
  const serviceArea = getServiceArea(values.city);
  const riskFlags = computeRiskFlags(values);
  const adminSummary = buildAdminSummary(values, riskFlags);

  const { data: serviceCategory } = await supabase
    .from("service_categories")
    .select("id")
    .eq("slug", values.serviceNeeded)
    .maybeSingle();

  const { data: serviceAreaRecord } = await supabase
    .from("service_areas")
    .select("id")
    .eq("city", serviceArea.city)
    .maybeSingle();

  const { data: customer, error: customerError } = await supabase
    .from("customers")
    .insert({
      name: values.name,
      phone: values.phone,
      email: values.email || null,
      consent_to_contact: values.consentToContact
    })
    .select("id")
    .single();

  if (customerError) throw customerError;

  const { data: vehicle, error: vehicleError } = await supabase
    .from("vehicles")
    .insert({
      customer_id: customer.id,
      year: values.vehicleYear,
      make: values.make,
      model: values.model,
      engine_size: values.engineSize || null,
      vin: values.vin || null,
      mileage: values.mileage || null,
      runs_drives: values.runsDrives
    })
    .select("id")
    .single();

  if (vehicleError) throw vehicleError;

  const { data: quoteRequest, error: quoteError } = await supabase
    .from("quote_requests")
    .insert({
      customer_id: customer.id,
      vehicle_id: vehicle.id,
      service_category_id: serviceCategory?.id ?? null,
      city: values.city,
      service_address: values.serviceAddress || null,
      service_area_id: serviceAreaRecord?.id ?? null,
      location_type: values.locationType,
      permission_to_work: values.permissionToWork,
      flat_safe_surface: values.flatSafeSurface,
      enough_space: values.enoughSpace || null,
      parts_already_purchased: values.partsAlreadyPurchased,
      customer_parts_details: values.customerPartsDetails || null,
      symptoms: values.symptoms || null,
      warning_lights: values.warningLights,
      urgency: values.urgency,
      preferred_windows: values.preferredWindows || null,
      quote_acknowledged: values.quoteAcknowledged,
      not_booking_acknowledged: values.notBookingAcknowledged,
      alignment_acknowledged: values.alignmentAcknowledged,
      risk_flags: riskFlags,
      admin_summary: adminSummary
    })
    .select("id")
    .single();

  if (quoteError) throw quoteError;

  for (const file of photos) {
    const storagePath = `quote-requests/${quoteRequest.id}/${randomUUID()}-${sanitizeFileName(file.name)}`;
    const { error: uploadError } = await supabase.storage.from("quote-media").upload(storagePath, file, {
      contentType: file.type,
      upsert: false
    });

    if (uploadError) throw uploadError;

    const { error: mediaError } = await supabase.from("quote_media").insert({
      quote_request_id: quoteRequest.id,
      storage_bucket: "quote-media",
      storage_path: storagePath,
      file_name: file.name,
      file_type: file.type,
      file_size_bytes: file.size
    });

    if (mediaError) throw mediaError;
  }

  try {
    await sendQuoteNotification({
      quoteRequestId: quoteRequest.id,
      values,
      adminSummary,
      riskFlags,
      photoCount: photos.length
    });
  } catch (error) {
    console.error("Quote request saved, but notification email failed.", error);
  }

  redirect("/request-quote/thanks");
}
