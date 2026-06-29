import { QuoteRequestForm } from "@/components/forms/quote-request-form";
import { PageHeader } from "@/components/site/page-header";

export const metadata = {
  title: "Request a Quote"
};

export default async function RequestQuotePage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const showConfigurationError = params?.error === "configuration";

  return (
    <>
      <PageHeader
        eyebrow="Get Your Quote"
        title="Tell us about your vehicle before the phone call."
        description="The more complete the request, the faster we can review whether the job fits mobile service and what the next step should be."
      />
      <section className="section-pad">
        <div className="container-page max-w-4xl">
          {showConfigurationError ? (
            <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm leading-6 text-destructive">
              Quote requests are not connected yet. Add <code className="font-bold">SUPABASE_SERVICE_ROLE_KEY</code> to the local environment and restart the website.
            </div>
          ) : null}
          <QuoteRequestForm />
        </div>
      </section>
    </>
  );
}
