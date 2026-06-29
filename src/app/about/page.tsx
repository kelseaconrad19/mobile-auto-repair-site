import { CTASection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet Tim"
        title="Honest work from someone local."
        description="This business is built around practical maintenance, clear explanations, and knowing when a job is better handled by a shop."
      />
      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex min-h-72 items-center justify-center rounded-lg border bg-secondary text-center text-sm font-semibold text-muted-foreground">
            Real photo placeholder
          </div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              Tim started this business because he likes fixing things the right way and helping people avoid the stress of a full shop visit when they do not need one.
            </p>
            <p>
              His background is in automotive service, including service management work with customers and technicians, along with hands-on experience in brakes, suspension, oil changes, batteries, and everyday upkeep.
            </p>
            <p>
              This is not a full-service shop. It is careful mobile maintenance and light repair at your home, workplace, church, campus, or wherever the vehicle can be worked on safely.
            </p>
            <p>
              The promise is simple: take a look, tell the truth about what fits, and confirm the price before any work begins.
            </p>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
