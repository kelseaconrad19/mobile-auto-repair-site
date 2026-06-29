import { PageHeader } from "@/components/site/page-header";

const policies = [
  {
    title: "Warranty",
    body: "We stand behind our labor. If something we installed fails due to workmanship within the documented warranty window, we will make it right. Parts are covered by the manufacturer or supplier warranty."
  },
  {
    title: "Diagnostics",
    body: "A code scan or basic inspection points us toward a likely cause. It is not a guaranteed diagnosis. If a problem needs deeper diagnostic equipment, we will say so."
  },
  {
    title: "Parts",
    body: "We usually source parts as part of the service. Parts pricing includes handling for sourcing time and travel. Customer-supplied parts are allowed, but labor is priced differently and unsafe parts may be declined."
  },
  {
    title: "Safety and Declines",
    body: "Safety comes first. We may decline or postpone work because of surface conditions, weather, rust, access, wrong parts, unclear permission, or work that needs a full shop."
  },
  {
    title: "Alignments After Suspension Work",
    body: "Any strut, control arm, or tie rod replacement requires a wheel alignment afterward. We do not perform alignments, so that follow-up shop visit is not included."
  },
  {
    title: "Appointment Requests",
    body: "Submitting a quote request or preferred window is not a booking. Your appointment is final only after we review the details and confirm directly with you."
  }
];

export const metadata = {
  title: "Policies"
};

export default function PoliciesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Fine Print, Made Plain"
        title="Policies that protect the customer and the work."
        description="These terms keep expectations clear before anyone schedules a mobile repair visit."
      />
      <section className="section-pad">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <article key={policy.title} className="rounded-lg border bg-card p-5">
              <h2 className="text-lg font-bold text-primary">{policy.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{policy.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
