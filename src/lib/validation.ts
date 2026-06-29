import { z } from "zod";
import { serviceAreas, serviceCategories } from "@/lib/site-content";

const serviceSlugs = serviceCategories.map((service) => service.slug) as [string, ...string[]];
const cityNames = serviceAreas.map((area) => area.city) as [string, ...string[]];

export const quoteFormSchema = z
  .object({
    name: z.string().min(2, "Please enter your name."),
    phone: z.string().min(7, "Please enter a phone number."),
    email: z.string().email("Please enter a valid email.").optional().or(z.literal("")),
    consentToContact: z.boolean().refine(Boolean, "Consent is required."),
    vehicleYear: z.coerce.number().int().min(1950).max(new Date().getFullYear() + 1),
    make: z.string().min(1, "Please enter the make."),
    model: z.string().min(1, "Please enter the model."),
    engineSize: z.string().optional(),
    mileage: z.coerce.number().int().nonnegative().optional().or(z.literal("").transform(() => undefined)),
    vin: z.string().max(17).optional(),
    runsDrives: z.enum(["yes", "no", "sort_of"]),
    city: z.enum(cityNames),
    serviceAddress: z.string().optional(),
    locationType: z.enum(["home", "work", "school", "church", "apartment", "parking_lot", "other"]),
    permissionToWork: z.enum(["yes", "no", "not_sure"]),
    flatSafeSurface: z.enum(["yes", "no", "not_sure"]),
    enoughSpace: z.enum(["yes", "no", "not_sure"]).optional().or(z.literal("")),
    serviceNeeded: z.enum(serviceSlugs),
    symptoms: z.string().optional(),
    warningLights: z.array(z.string()).default([]),
    partsAlreadyPurchased: z.boolean(),
    customerPartsDetails: z.string().optional(),
    recentRepairs: z.string().optional(),
    urgency: z.enum(["normal", "soon", "same_day_if_possible"]).default("normal"),
    preferredWindows: z.string().optional(),
    quoteAcknowledged: z.boolean().refine(Boolean, "Please acknowledge final quote review."),
    notBookingAcknowledged: z.boolean().refine(Boolean, "Please acknowledge this is not a booking."),
    alignmentAcknowledged: z.boolean().default(false)
  })
  .superRefine((values, ctx) => {
    const service = serviceCategories.find((item) => item.slug === values.serviceNeeded);
    if (service?.requiresAlignmentAck && !values.alignmentAcknowledged) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["alignmentAcknowledged"],
        message: "Please acknowledge that alignment is not included after this type of work."
      });
    }

    if (values.partsAlreadyPurchased && !values.customerPartsDetails?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customerPartsDetails"],
        message: "Please tell us what parts you already have."
      });
    }
  });

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const statusSchema = z.object({
  quoteRequestId: z.string().uuid(),
  status: z.enum(["new", "reviewing", "needs_info", "quoted", "accepted", "declined", "archived"]),
  customerMessage: z.string().optional()
});

export const noteSchema = z.object({
  quoteRequestId: z.string().uuid(),
  note: z.string().min(1, "Note cannot be blank.")
});

export const manualQuoteSchema = z.object({
  quoteRequestId: z.string().uuid(),
  laborCents: z.coerce.number().int().nonnegative().optional(),
  partsCents: z.coerce.number().int().nonnegative().optional(),
  travelFeeCents: z.coerce.number().int().nonnegative().optional(),
  shopFeeCents: z.coerce.number().int().nonnegative().optional(),
  disposalFeeCents: z.coerce.number().int().nonnegative().optional(),
  taxCents: z.coerce.number().int().nonnegative().optional(),
  totalCents: z.coerce.number().int().nonnegative().optional(),
  customerMessage: z.string().optional(),
  internalBreakdown: z.string().optional()
});
