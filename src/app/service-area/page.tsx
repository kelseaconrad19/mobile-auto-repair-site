import { CTASection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { ServiceAreaMap } from "@/components/site/service-area-map";

const zones = [
  {
    name: "Core Zone",
    areas: "Searcy and Beebe",
    approach: "Base trip fee only",
    notes: "The main service area for regular work."
  },
  {
    name: "Nearby Zone",
    areas: "Judsonia, Bald Knob, Kensett, Higginson, and similar towns",
    approach: "Base trip fee plus modest travel add-on",
    notes: "Comfortable extension of the core area."
  },
  {
    name: "Extended Area",
    areas: "Cabot, Jacksonville, Conway, Little Rock, and similar areas",
    approach: "Higher travel fee or job-size minimum",
    notes: "Best for larger jobs, bundled work, or multiple vehicles at one stop."
  }
];

export const metadata = {
  title: "Service Area"
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Where We Work"
        title="Searcy, Beebe, and selected nearby Arkansas towns."
        description="Travel fees are handled plainly. Farther trips usually need to make sense for the job size or be bundled with other work."
      />
      <section className="section-pad">
        <div className="container-page grid gap-6">
          <ServiceAreaMap />
          {zones.map((zone) => (
            <div key={zone.name} className="grid gap-4 rounded-lg border bg-card p-5 md:grid-cols-[0.7fr_1fr_1fr_1fr]">
              <h2 className="text-lg font-bold text-primary">{zone.name}</h2>
              <p className="text-sm leading-6 text-muted-foreground">{zone.areas}</p>
              <p className="text-sm leading-6 text-muted-foreground">{zone.approach}</p>
              <p className="text-sm leading-6 text-muted-foreground">{zone.notes}</p>
            </div>
          ))}
          <div className="rounded-lg border bg-secondary p-5">
            <h2 className="font-semibold text-primary">Farther away?</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Mention any other vehicle issues or multiple vehicles at the same location. Bundling often makes a farther trip work better for everyone.
            </p>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
