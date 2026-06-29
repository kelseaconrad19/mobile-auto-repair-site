"use client";

import { ChevronLeft, ChevronRight, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { submitQuoteRequest } from "@/app/request-quote/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";
import { serviceAreas, serviceCategories } from "@/lib/site-content";

const steps = ["Contact", "Vehicle", "Location", "Service", "Photos", "Review"];
const warningLightOptions = ["Check engine", "ABS", "Brake", "Battery", "Oil pressure", "Temperature", "TPMS"];

function Field({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-2">{children}</div>;
}

export function QuoteRequestForm() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string>(serviceCategories[0].slug);
  const [partsPurchased, setPartsPurchased] = useState(false);

  const selectedService = useMemo(() => serviceCategories.find((item) => item.slug === service), [service]);

  function next() {
    setStep((value) => Math.min(value + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previous() {
    setStep((value) => Math.max(value - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <form action={submitQuoteRequest} className="rounded-lg border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-muted-foreground">
          <span>
            Step {step + 1} of {steps.length}: {steps[step]}
          </span>
          <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="h-2 rounded-full bg-secondary">
          <div className="h-2 rounded-full bg-accent transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
      </div>

      <div className={step === 0 ? "grid gap-4" : "hidden"}>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <Label htmlFor="name">Name *</Label>
            <Input id="name" name="name" required autoComplete="name" />
          </Field>
          <Field>
            <Label htmlFor="phone">Phone *</Label>
            <Input id="phone" name="phone" required autoComplete="tel" />
          </Field>
        </div>
        <Field>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" />
        </Field>
        <label className="flex gap-3 rounded-md border bg-secondary/60 p-3 text-sm">
          <input type="checkbox" name="consentToContact" required />
          I agree to be contacted by text or phone about this quote request.
        </label>
      </div>

      <div className={step === 1 ? "grid gap-4" : "hidden"}>
        <div className="grid gap-4 md:grid-cols-3">
          <Field>
            <Label htmlFor="vehicleYear">Vehicle year *</Label>
            <Input id="vehicleYear" name="vehicleYear" type="number" required min={1950} />
          </Field>
          <Field>
            <Label htmlFor="make">Make *</Label>
            <Input id="make" name="make" required />
          </Field>
          <Field>
            <Label htmlFor="model">Model *</Label>
            <Input id="model" name="model" required />
          </Field>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Field>
            <Label htmlFor="engineSize">Engine size</Label>
            <Input id="engineSize" name="engineSize" placeholder="2.4L, V6, not sure" />
          </Field>
          <Field>
            <Label htmlFor="mileage">Mileage</Label>
            <Input id="mileage" name="mileage" type="number" min={0} />
          </Field>
          <Field>
            <Label htmlFor="vin">VIN</Label>
            <Input id="vin" name="vin" maxLength={17} />
          </Field>
        </div>
        <Field>
          <Label htmlFor="runsDrives">Does it run and drive? *</Label>
          <Select id="runsDrives" name="runsDrives" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="sort_of">Sort of</option>
          </Select>
        </Field>
      </div>

      <div className={step === 2 ? "grid gap-4" : "hidden"}>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <Label htmlFor="city">City / area *</Label>
            <Select id="city" name="city" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {serviceAreas.map((area) => (
                <option key={area.city} value={area.city}>
                  {area.city}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="serviceAddress">Service address</Label>
            <Input id="serviceAddress" name="serviceAddress" placeholder="Helpful for review, not shown publicly" />
          </Field>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <Label htmlFor="locationType">Where is the vehicle? *</Label>
            <Select id="locationType" name="locationType" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option value="home">Home</option>
              <option value="work">Work</option>
              <option value="school">School</option>
              <option value="church">Church</option>
              <option value="apartment">Apartment</option>
              <option value="parking_lot">Parking lot</option>
              <option value="other">Other</option>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="permissionToWork">Permission to work there? *</Label>
            <Select id="permissionToWork" name="permissionToWork" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="not_sure">Not sure</option>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="flatSafeSurface">Flat, safe surface? *</Label>
            <Select id="flatSafeSurface" name="flatSafeSurface" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="not_sure">Not sure</option>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="enoughSpace">Enough room around the vehicle?</Label>
            <Select id="enoughSpace" name="enoughSpace" defaultValue="">
              <option value="">Choose one</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="not_sure">Not sure</option>
            </Select>
          </Field>
        </div>
      </div>

      <div className={step === 3 ? "grid gap-4" : "hidden"}>
        <Field>
          <Label htmlFor="serviceNeeded">Service needed *</Label>
          <Select id="serviceNeeded" name="serviceNeeded" required value={service} onChange={(event) => setService(event.target.value)}>
            {serviceCategories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field>
          <Label htmlFor="symptoms">Symptoms or description</Label>
          <Textarea id="symptoms" name="symptoms" placeholder="Tell us what is happening, when it started, and anything you have noticed." />
        </Field>
        <div className="grid gap-2">
          <Label>Warning lights</Label>
          <div className="grid gap-2 sm:grid-cols-2">
            {warningLightOptions.map((light) => (
              <label key={light} className="flex gap-2 rounded-md border bg-white p-3 text-sm">
                <input type="checkbox" name="warningLights" value={light} />
                {light}
              </label>
            ))}
          </div>
        </div>
        <Field>
          <Label htmlFor="partsAlreadyPurchased">Are parts already purchased? *</Label>
          <Select
            id="partsAlreadyPurchased"
            name="partsAlreadyPurchased"
            required
            defaultValue="false"
            onChange={(event) => setPartsPurchased(event.target.value === "true")}
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </Select>
        </Field>
        {partsPurchased ? (
          <Field>
            <Label htmlFor="customerPartsDetails">What parts do you have? *</Label>
            <Textarea id="customerPartsDetails" name="customerPartsDetails" placeholder="Brand, part number, where purchased, and anything else helpful." />
          </Field>
        ) : null}
      </div>

      <div className={step === 4 ? "grid gap-4" : "hidden"}>
        <div className="rounded-md border border-dashed bg-secondary/60 p-4">
          <Upload className="h-5 w-5 text-accent" aria-hidden="true" />
          <Label htmlFor="photos" className="mt-3 block">
            Photos
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">Upload up to 6 photos. JPEG, PNG, WEBP, or HEIC only. Videos are not part of Phase 1.</p>
          <Input id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple className="mt-3 h-auto py-2" />
        </div>
        <Field>
          <Label htmlFor="recentRepairs">Recent repairs</Label>
          <Textarea id="recentRepairs" name="recentRepairs" placeholder="Anything recently replaced, inspected, or worked on?" />
        </Field>
        <Field>
          <Label htmlFor="urgency">Urgency</Label>
          <Select id="urgency" name="urgency" defaultValue="normal">
            <option value="normal">Normal</option>
            <option value="soon">Soon</option>
            <option value="same_day_if_possible">Same-day if possible</option>
          </Select>
        </Field>
      </div>

      <div className={step === 5 ? "grid gap-4" : "hidden"}>
        <Field>
          <Label htmlFor="preferredWindows">Preferred days or windows</Label>
          <Textarea id="preferredWindows" name="preferredWindows" placeholder="Example: weekday evenings, Saturday morning, Monday after lunch." />
        </Field>
        <label className="flex gap-3 rounded-md border bg-secondary/60 p-3 text-sm">
          <input type="checkbox" name="quoteAcknowledged" required />
          I understand the final quote depends on vehicle details, parts, condition, and review.
        </label>
        <label className="flex gap-3 rounded-md border bg-secondary/60 p-3 text-sm">
          <input type="checkbox" name="notBookingAcknowledged" required />
          I understand this is a request, not a confirmed appointment.
        </label>
        {selectedService?.requiresAlignmentAck ? (
          <label className="flex gap-3 rounded-md border border-accent/40 bg-accent/10 p-3 text-sm">
            <input type="checkbox" name="alignmentAcknowledged" required />
            I understand suspension work may require an alignment afterward, and alignment is not included.
          </label>
        ) : (
          <input type="hidden" name="alignmentAcknowledged" value="false" />
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 border-t pt-5">
        <Button type="button" variant="outline" onClick={previous} disabled={step === 0}>
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button type="button" variant="accent" onClick={next}>
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button type="submit" variant="accent">
            Submit Quote Request
          </Button>
        )}
      </div>
    </form>
  );
}
