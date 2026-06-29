import { ArrowRight, BatteryCharging, CheckCircle2, Disc3, Filter, Gauge, ShieldCheck, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ServiceAreaMap } from "@/components/site/service-area-map";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";

const homeServices = [
  {
    name: "Oil Changes",
    description: "Routine oil and filter service completed where your vehicle is parked.",
    icon: Gauge
  },
  {
    name: "Brake Service",
    description: "Brake pads, rotors, inspections, and common brake noise checks.",
    icon: Disc3
  },
  {
    name: "Batteries",
    description: "Battery testing and replacement without a trip to the parts store.",
    icon: BatteryCharging
  },
  {
    name: "Filters",
    description: "Engine air filters, cabin filters, bulbs, and simple maintenance items.",
    icon: Filter
  },
  {
    name: "Suspension Basics",
    description: "Mobile-friendly shocks, struts, sway bar links, and related concerns.",
    icon: Wrench
  },
  {
    name: "Diagnostic Scans",
    description: "Code scans with plain-language explanations and honest next steps.",
    icon: ShieldCheck
  }
];

const heroTrustBadges = ["Mobile Service", "Honest Pricing", "Light Repairs & Maintenance", "Serving the Central Arkansas Area"];
const localCredibility = ["Local Owner", "Mobile Convenience", "Honest Recommendations", "No Shop Waiting Room", "Straightforward Pricing"];
const serviceAreaCities = ["Searcy", "Beebe", "Cabot", "Ward", "McRae", "El Paso", "Austin"];

export default function HomePage() {
  return (
    <>
      <section className="border-b bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)]">
        <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[60fr_40fr] lg:items-center lg:gap-14 lg:py-20">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">Searcy & Beebe Mobile Auto Repair</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-tight text-primary sm:text-6xl">
              Auto repair that comes to you.
            </h1>
            <p className="mt-5 max-w-[600px] text-xl leading-8 text-muted-foreground">
              Skip the waiting room. We provide oil changes, brakes, batteries, filters, and common maintenance right where your vehicle is parked.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/request-quote" variant="accent" size="lg">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/services" variant="outline" size="lg">
                See Services
              </LinkButton>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="rounded-2xl border border-[#EAECEF] bg-white p-3 shadow-[0_20px_50px_rgba(23,50,77,.15)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/family-photo.png"
                  alt="Tim and his family standing outdoors"
                  fill
                  priority
                  unoptimized
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "50% 12%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-white py-6">
        <div className="container-page grid gap-3 md:grid-cols-4">
          {heroTrustBadges.map((badge) => (
            <div key={badge} className="flex items-center gap-3 rounded-lg border border-[#EAECEF] bg-white p-4 shadow-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="font-bold text-primary">{badge}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-primary">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Services</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Common work we can handle at your driveway.</h2>
              <p className="mt-3 max-w-2xl text-white/80">
                Dino&apos;s Mobile Auto Repair focuses on maintenance and light repairs that can be done safely without a shop visit.
              </p>
            </div>
            <LinkButton href="/services" variant="outline" className="border-white/70 bg-transparent text-white hover:bg-white hover:text-primary">
              View All Services
            </LinkButton>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={service.name} className="relative overflow-hidden">
                  {index % 2 === 0 ? (
                    <Image
                      src="/images/dino-mascot-small.png"
                      alt=""
                      width={54}
                      height={78}
                      className="pointer-events-none absolute bottom-3 right-3 opacity-[0.08]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <CardHeader>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/services" className="text-sm font-bold text-primary underline decoration-accent underline-offset-4 hover:text-accent">
                      Learn More
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-8 lg:grid-cols-[35fr_65fr] lg:items-center">
          <div className="max-w-sm rounded-2xl border border-[#EAECEF] bg-white p-3 shadow-[0_16px_36px_rgba(23,50,77,.12)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/tim-professional-portrait.png"
                alt="Tim, owner of Dino's Mobile Auto Repair"
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "58% 38%" }}
              />
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">Local owner, professional service</p>
              <h2 className="mt-2 text-3xl font-extrabold text-primary sm:text-4xl">Hi, I’m Tim.</h2>
              <div className="mt-4 space-y-4 text-lg leading-8 text-muted-foreground">
                <p>
                  After working in the automotive industry, I started Dino&apos;s Mobile Auto Repair to make maintenance and light repairs easier for busy families, students, and working professionals.
                </p>
                <p>My goal is simple: honest service, fair pricing, and quality work done where your vehicle is already parked.</p>
              </div>
              <div className="mt-6">
                <LinkButton href="/about" variant="outline">
                  Learn More About Tim
                </LinkButton>
              </div>
            </div>

            <div className="rounded-lg border border-[#EAECEF] bg-secondary p-5">
              <h3 className="text-xl font-bold text-primary">Why Customers Choose Us</h3>
              <div className="mt-4 grid gap-3">
                {localCredibility.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Service Area</p>
            <h2 className="mt-2 text-3xl font-bold text-primary">Proudly Serving Searcy, Beebe, and Surrounding Areas</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              We serve core towns regularly and review nearby areas case by case based on the job, travel time, and safe work location.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {serviceAreaCities.map((city) => (
                <span key={city} className="rounded-full border border-[#D7DCE1] bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
                  {city}
                </span>
              ))}
            </div>
          </div>

          <ServiceAreaMap compact />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page overflow-hidden rounded-2xl border border-[#EAECEF] bg-[linear-gradient(135deg,#17324D_0%,#203F5F_100%)] p-6 text-white shadow-[0_20px_50px_rgba(23,50,77,.18)] sm:p-8 lg:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_260px] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Straightforward estimates</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Need a Quote?</h2>
              <p className="mt-4 max-w-2xl text-white/85">
                Tell us about your vehicle and the service you need. We&apos;ll provide a straightforward estimate and let you know if it&apos;s something we can handle.
              </p>
              <div className="mt-6">
                <LinkButton href="/request-quote" variant="accent" size="lg">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </LinkButton>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[230px] md:max-w-[260px]">
              <div className="absolute inset-x-5 bottom-1 h-8 rounded-full bg-black/20 blur-xl" aria-hidden="true" />
              <Image
                src="/images/dino-mascot.png"
                alt="Dino mascot holding a wrench"
                width={260}
                height={380}
                className="relative max-h-[260px] w-auto scale-x-[-1] object-contain md:max-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
