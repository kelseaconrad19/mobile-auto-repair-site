import { serviceAreas, serviceCategories } from "@/lib/site-content";
import type { QuoteFormValues } from "@/lib/validation";

const outOfScopePatterns = [
  /transmission/i,
  /internal engine/i,
  /head gasket/i,
  /timing (belt|chain)/i,
  /\bac\b|air conditioning/i,
  /alignment/i,
  /tire (mount|mounting|balance|balancing)/i,
  /exhaust/i,
  /lift/i
];

const safetyPatterns = [
  /flashing check engine/i,
  /brake pedal (goes|went)?\s*(to the )?floor/i,
  /soft brake pedal/i,
  /severe overheating/i,
  /oil pressure/i,
  /major fluid leak/i,
  /loose wheel/i,
  /fuel smell/i,
  /smoke/i,
  /steer/i
];

export function getServiceArea(city: string) {
  return serviceAreas.find((area) => area.city === city) ?? serviceAreas[serviceAreas.length - 1];
}

export function getServiceCategory(slug: string) {
  return serviceCategories.find((service) => service.slug === slug);
}

export function computeRiskFlags(values: Pick<QuoteFormValues, "runsDrives" | "permissionToWork" | "flatSafeSurface" | "partsAlreadyPurchased" | "urgency" | "city" | "serviceNeeded" | "symptoms">) {
  const flags = new Set<string>();
  const serviceArea = getServiceArea(values.city);
  const service = getServiceCategory(values.serviceNeeded);
  const symptoms = values.symptoms ?? "";

  if (values.runsDrives === "no") flags.add("vehicle_not_running");
  if (values.permissionToWork === "no" || values.permissionToWork === "not_sure") {
    flags.add("location_permission_unclear");
  }
  if (values.flatSafeSurface === "no" || values.flatSafeSurface === "not_sure") {
    flags.add("unsafe_surface");
  }
  if (values.partsAlreadyPurchased) flags.add("customer_supplied_parts");
  if (values.urgency === "same_day_if_possible") flags.add("same_day_request");
  if (serviceArea.zone === "zone_3") flags.add("extended_zone");
  if (service?.requiresAlignmentAck) flags.add("alignment_required");
  if (outOfScopePatterns.some((pattern) => pattern.test(symptoms))) flags.add("out_of_scope_language");
  if (safetyPatterns.some((pattern) => pattern.test(symptoms))) flags.add("safety_concern");

  return Array.from(flags);
}

export function buildAdminSummary(values: QuoteFormValues, riskFlags: string[]) {
  const service = getServiceCategory(values.serviceNeeded);
  const area = getServiceArea(values.city);
  const lines = [
    `${values.name} requested ${service?.name ?? values.serviceNeeded} for a ${values.vehicleYear} ${values.make} ${values.model}.`,
    `Location: ${values.city}${values.serviceAddress ? `, ${values.serviceAddress}` : ""} (${area.label}).`,
    `Access: ${values.locationType}, permission ${values.permissionToWork}, flat/safe surface ${values.flatSafeSurface}.`,
    `Vehicle runs/drives: ${values.runsDrives}. Parts already purchased: ${values.partsAlreadyPurchased ? "yes" : "no"}.`,
    riskFlags.length > 0 ? `Risk flags: ${riskFlags.join(", ")}.` : "Risk flags: none."
  ];

  if (values.symptoms) lines.push(`Customer notes: ${values.symptoms}`);
  if (values.preferredWindows) lines.push(`Preferred windows: ${values.preferredWindows}`);

  return lines.join("\n");
}
