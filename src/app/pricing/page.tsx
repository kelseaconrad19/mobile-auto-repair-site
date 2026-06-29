import { CTASection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { pricingRows } from "@/lib/site-content";

export const metadata = {
  title: "Pricing"
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Starting Prices"
        title="Fair starting points, reviewed before work begins."
        description="Prices below are starting points for common vehicles with normal access. Final price depends on year, make, model, parts, location, and what we find once we take a look."
      />
      <section className="section-pad bg-secondary">
        <div className="container-page">
          <div className="overflow-hidden rounded-lg border bg-card">
            <div className="grid grid-cols-4 bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">
              <span>Service</span>
              <span>Starting At</span>
              <span>Parts</span>
              <span>Notes</span>
            </div>
            {pricingRows.map((row) => (
              <div key={row[0]} className="grid grid-cols-1 gap-2 border-t px-4 py-4 text-sm sm:grid-cols-4">
                <span className="font-semibold text-primary">{row[0]}</span>
                <span className="font-bold text-accent">{row[1]}</span>
                <span>{row[2]}</span>
                <span className="text-muted-foreground">{row[3]}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border bg-card p-5">
              <h2 className="font-semibold text-primary">Travel Fees</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Travel fees are based on service area and may vary by exact location. We confirm the final fee before any appointment is locked in.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-5">
              <h2 className="font-semibold text-primary">Parts</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                We usually source parts for you. Customer-supplied parts are allowed, but labor is priced differently and unsafe or incorrect parts may be declined.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
