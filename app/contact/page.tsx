"use client";

import { EnquireForm } from "@/components/enquire-form";
import { FadeIn } from "@/components/fade-in";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { business } from "@/lib/data";
import { Clock, Mail, MapPin, Phone, User } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1 pt-[4.5rem]">
        <section className="bg-navy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Contact information
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black uppercase sm:text-5xl">
              Get in touch
            </h1>
          </div>
        </section>
        <section className="bg-background py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn>
              <div className="space-y-4">
                <div className="flex gap-3 rounded-2xl border border-border bg-white p-5">
                  <User className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Owner
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold text-navy">
                      {business.owner}
                    </p>
                  </div>
                </div>
                <a
                  href={business.phoneHref}
                  className="flex gap-3 rounded-2xl border border-border bg-white p-5 transition hover:border-gold"
                >
                  <Phone className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Mobile
                    </p>
                    <p className="mt-1 font-semibold text-navy">
                      {business.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={business.emailHref}
                  className="flex gap-3 rounded-2xl border border-border bg-white p-5 transition hover:border-gold"
                >
                  <Mail className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Email
                    </p>
                    <p className="mt-1 font-semibold text-navy">
                      {business.email}
                    </p>
                  </div>
                </a>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 rounded-2xl border border-border bg-white p-5 transition hover:border-gold"
                >
                  <MapPin className="mt-0.5 size-5 shrink-0 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Location
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-navy">
                      {business.address}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Plant: {business.plantLocation}
                    </p>
                  </div>
                </a>
                <div className="flex gap-3 rounded-2xl border border-border bg-white p-5">
                  <Clock className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Working hours
                    </p>
                    <p className="mt-1 text-sm text-navy">{business.hours}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-black uppercase text-navy">
                  Send enquiry
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Opens WhatsApp with your silica sand enquiry ready to send.
                </p>
                <div className="mt-6">
                  <EnquireForm />
                </div>
              </div>
            </FadeIn>
          </div>
          <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="KGN Enterprises map"
                  src={business.mapsEmbed}
                  className="h-80 w-full sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
