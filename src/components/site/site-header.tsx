"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LinkButton } from "@/components/ui/button";
import { navItems } from "@/lib/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Dino's Mobile Auto Repair home">
          <Image
            src="/images/dino-mascot-small.png"
            alt=""
            width={34}
            height={50}
            className="h-10 w-auto object-contain"
            aria-hidden="true"
          />
          <Image
            src="/images/dinos-mobile-auto-wordmark.png"
            alt="Dino's Mobile Auto Repair"
            width={166}
            height={70}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-2 py-1 text-sm font-semibold transition hover:text-accent ${
                pathname === item.href ? "border-accent text-accent" : "border-transparent text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <LinkButton href="/request-quote" variant="accent">
            Request a Quote
          </LinkButton>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t bg-background md:hidden">
          <nav className="container-page grid gap-1 py-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2 py-3 text-sm font-semibold hover:bg-secondary hover:text-accent ${
                  pathname === item.href ? "text-accent underline decoration-accent underline-offset-4" : "text-primary"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <LinkButton href="/request-quote" variant="accent" className="mt-2 w-full" onClick={() => setOpen(false)}>
              Request a Quote
            </LinkButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
