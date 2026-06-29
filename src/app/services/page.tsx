import { CTASection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { outOfScopeServices, serviceCategories } from "@/lib/site-content";
import { BatteryCharging, Disc3, Gauge, ShieldCheck, Sparkles, Truck, Wrench } from "lucide-react";

const serviceIcons = [Disc3, Wrench, Gauge, BatteryCharging, Truck, ShieldCheck, Wrench, Sparkles, Gauge];

export const metadata = {
  title: "Services"
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Offer"
        title="Mobile maintenance and light repair, with clear limits."
        description="We handle the jobs that make sense mobile and stay honest about the ones that need a full shop."
      />
      <section className="section-pad">
        <div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((service, index) => {
            const Icon = serviceIcons[index] ?? Wrench;
            return (
            <Card key={service.slug}>
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle>{service.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{service.summary}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent">
                  {service.scopeTier === "advertise" ? "Advertised service" : "Reviewed case by case"}
                </p>
              </CardContent>
            </Card>
            );
          })}
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-2xl font-bold text-primary">What We Don&apos;t Do</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
              To keep things safe and honest, these jobs are outside Phase 1 mobile service. If your request falls here, we will tell you directly.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {outOfScopeServices.map((item) => (
                <div key={item} className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-primary">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
