import { CTASection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { faqItems } from "@/lib/site-content";

export const metadata = {
  title: "FAQ"
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="Good Questions"
        title="Clear answers before you have to ask."
        description="These are the questions that usually come up before a mobile maintenance or light repair visit."
      />
      <section className="section-pad">
        <div className="container-page max-w-4xl">
          <div className="divide-y rounded-lg border bg-card">
            {faqItems.map((item) => (
              <details key={item.question} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-primary">
                  {item.question}
                  <span className="float-right text-accent group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
