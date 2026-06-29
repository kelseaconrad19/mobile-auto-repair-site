import { LinkButton } from "@/components/ui/button";
import { contactEmail } from "@/lib/site-content";

export const metadata = {
  title: "Quote Request Received"
};

export default function QuoteThanksPage() {
  return (
    <section className="section-pad">
      <div className="container-page max-w-2xl">
        <div className="rounded-lg border bg-card p-8 text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Request received</p>
          <h1 className="mt-3 text-3xl font-bold text-primary">Got your request.</h1>
          <p className="mt-4 text-muted-foreground">
            We will review the vehicle, service, location, and photos, then get back to you shortly with next steps. This is not a confirmed appointment yet.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Need to add anything? Email{" "}
            <a href={`mailto:${contactEmail}`} className="font-bold text-primary underline decoration-accent underline-offset-4 hover:text-accent">
              {contactEmail}
            </a>
            .
          </p>
          <div className="mt-6">
            <LinkButton href="/">Back Home</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
