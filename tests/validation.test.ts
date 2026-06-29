import { describe, expect, it } from "vitest";
import { quoteFormSchema } from "@/lib/validation";

const validQuote = {
  name: "Sarah",
  phone: "5015550101",
  email: "",
  consentToContact: true,
  vehicleYear: 2015,
  make: "Toyota",
  model: "Camry",
  engineSize: "",
  mileage: "",
  vin: "",
  runsDrives: "yes",
  city: "Searcy",
  serviceAddress: "",
  locationType: "home",
  permissionToWork: "yes",
  flatSafeSurface: "yes",
  enoughSpace: "yes",
  serviceNeeded: "brake-service",
  symptoms: "Grinding sound when braking.",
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

describe("quote form validation", () => {
  it("accepts a complete phase 1 quote request", () => {
    expect(quoteFormSchema.safeParse(validQuote).success).toBe(true);
  });

  it("requires customer parts details when parts are already purchased", () => {
    const result = quoteFormSchema.safeParse({
      ...validQuote,
      partsAlreadyPurchased: true,
      customerPartsDetails: ""
    });

    expect(result.success).toBe(false);
  });

  it("requires alignment acknowledgment for suspension requests", () => {
    const result = quoteFormSchema.safeParse({
      ...validQuote,
      serviceNeeded: "suspension-steering",
      alignmentAcknowledged: false
    });

    expect(result.success).toBe(false);
  });
});
