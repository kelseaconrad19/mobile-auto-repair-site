import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="bg-secondary">
      <div className="container-page py-12">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-primary">Tell us about the vehicle before you call.</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Send the service, location, vehicle details, and photos in one place. We will review it and get back to you with next steps.
            </p>
          </div>
          <LinkButton href="/request-quote" variant="accent" size="lg">
            Start Your Quote <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
