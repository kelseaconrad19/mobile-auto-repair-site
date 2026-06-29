import Image from "next/image";
import Link from "next/link";
import { contactEmail, navItems } from "@/lib/site-content";

export function SiteFooter() {
  const serviceAreas = ["Searcy", "Beebe", "Cabot", "Ward", "McRae", "El Paso", "Austin"];

  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white p-2">
              <Image
                src="/images/dinos-mobile-auto-logo.png"
                alt="Dino's Mobile Auto Repair"
                width={170}
                height={108}
                className="h-12 w-auto object-contain"
              />
            </div>
            {/* <Image
              src="/images/dino-mascot-small.png"
              alt=""
              width={42}
              height={62}
              className="hidden h-14 w-auto object-contain sm:block"
              aria-hidden="true"
            /> */}
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-secondary">
            Honest mobile maintenance and light repair serving Searcy, Beebe, and nearby Arkansas communities.
          </p>
          <p className="mt-4 text-sm text-white">Submitting a request is not a booking. Every quote is reviewed before work is scheduled.</p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h2>
          <div className="mt-4 grid gap-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-secondary hover:text-accent">
              {item.label}
            </Link>
          ))}
          <Link href="/request-quote" className="text-sm text-secondary hover:text-accent">
            Request Quote
          </Link>
          <Link href="/policies" className="text-sm text-secondary hover:text-accent">
            Policies
          </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">Contact & Area</h2>
          <div className="mt-4 space-y-2 text-sm text-secondary">
            <p className="text-white">Dino&apos;s Mobile Auto Repair</p>
            <p>Request quotes online for maintenance and light repair.</p>
            <p>
              Email:{" "}
              <a href={`mailto:${contactEmail}`} className="text-white underline decoration-accent underline-offset-4 hover:text-accent">
                {contactEmail}
              </a>
            </p>
            <p>Serving: {serviceAreas.join(", ")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
