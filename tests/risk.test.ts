import { describe, expect, it } from "vitest";
import { computeRiskFlags, getServiceArea } from "@/lib/risk";
import type { QuoteFormValues } from "@/lib/validation";

const baseValues: QuoteFormValues = {
  name: "Sarah",
  phone: "5015550101",
  email: "",
  consentToContact: true,
  vehicleYear: 2014,
  make: "Honda",
  model: "Civic",
  engineSize: "",
  mileage: undefined,
  vin: "",
  runsDrives: "yes",
  city: "Searcy",
  serviceAddress: "",
  locationType: "home",
  permissionToWork: "yes",
  flatSafeSurface: "yes",
  enoughSpace: "yes",
  serviceNeeded: "brake-service",
  symptoms: "",
  warningLights: [],
  partsAlreadyPurchased: false,
  customerPartsDetails: "",
  recentRepairs: "",
  urgency: "normal",
  preferredWindows: "",
  quoteAcknowledged: true,
  notBookingAcknowledged: true,
  alignmentAcknowledged: false
};

describe("service area mapping", () => {
  it("maps extended cities to zone 3", () => {
    expect(getServiceArea("Conway").zone).toBe("zone_3");
  });
});

describe("risk flags", () => {
  it("flags location and vehicle risks without auto-declining", () => {
    const flags = computeRiskFlags({
      ...baseValues,
      runsDrives: "no",
      permissionToWork: "not_sure",
      flatSafeSurface: "no",
      partsAlreadyPurchased: true,
      urgency: "same_day_if_possible"
    });

    expect(flags).toEqual(
      expect.arrayContaining(["vehicle_not_running", "location_permission_unclear", "unsafe_surface", "customer_supplied_parts", "same_day_request"])
    );
  });

  it("flags out-of-scope and safety language from symptoms", () => {
    const flags = computeRiskFlags({
      ...baseValues,
      symptoms: "Transmission issue and smoke from the vehicle."
    });

    expect(flags).toEqual(expect.arrayContaining(["out_of_scope_language", "safety_concern"]));
  });

  it("flags alignment-required services", () => {
    const flags = computeRiskFlags({
      ...baseValues,
      serviceNeeded: "suspension-steering"
    });

    expect(flags).toContain("alignment_required");
  });
});
