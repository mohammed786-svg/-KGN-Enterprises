"use client";

import { EnquireForm } from "@/components/enquire-form";
import { FadeIn } from "@/components/fade-in";
import { GradingCharts } from "@/components/grading-charts";
import { HeroBanner } from "@/components/hero-banner";
import { PageLoader } from "@/components/page-loader";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VideoShowcase } from "@/components/video-showcase";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import {
  business,
  clients,
  features,
  processingPoints,
  sandGrades,
  services,
  stats,
  whyUs,
} from "@/lib/data";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Factory,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

const featureIcons = [ShieldCheck, Factory, Droplets, Sparkles];

export default function HomePage() {
  const [booted, setBooted] = useState(false);
  const onLoaderDone = useCallback(() => setBooted(true), []);

  return (
    <>
      <PageLoader onComplete={onLoaderDone} />
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1">
        <HeroBanner ready={booted} />

        <section className="bg-navy">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-10">
            {features.map((f, i) => {
              const Icon = featureIcons[i] ?? ShieldCheck;
              return (
                <FadeIn key={f.title} delay={i * 0.05}>
                  <div className="flex items-start gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold uppercase text-white">
                        {f.title}
                      </p>
                      <p className="mt-1 text-sm text-white/60">{f.text}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Overview */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Company overview
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase tracking-tight text-navy sm:text-4xl">
                {business.name}
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                {business.overview}
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-navy">
                <User className="size-4 text-gold" />
                Owner: {business.owner}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Plant: {business.plantLocation}
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-navy px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition hover:bg-navy hover:text-white"
              >
                Read more
                <ArrowRight className="size-4" />
              </Link>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/hero.jpg"
                  alt="KGN Enterprises plant and yard"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Sand grades */}
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Our products
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                We specialize in 2 grades of silica sand
              </h2>
            </FadeIn>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {sandGrades.map((g, i) => (
                <FadeIn key={g.id} delay={i * 0.08}>
                  <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                    <div className={`relative aspect-[16/9] bg-gradient-to-br ${g.tone}`}>
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        className="object-cover mix-blend-multiply opacity-90"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="bg-navy px-6 py-5">
                      <h3 className="font-heading text-lg font-bold uppercase text-white">
                        {g.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/65">{g.description}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              All sand is meticulously graded to meet stringent foundry standards.
            </p>
          </div>
        </section>

        {/* Charts */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Grading specifications
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                AFS grades & material specs
              </h2>
            </FadeIn>
            <GradingCharts />
          </div>
        </section>

        {/* Processing */}
        <section className="bg-navy py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Processing capabilities
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-white sm:text-4xl">
                Dry & wet sand for casting industries
              </h2>
            </FadeIn>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processingPoints.map((p, i) => (
                <FadeIn key={p.title} delay={i * 0.05}>
                  <div className="h-full rounded-2xl border border-white/15 bg-navy-deep p-5">
                    <p className="font-heading text-sm font-bold uppercase text-gold">
                      {p.title}
                    </p>
                    <p className="mt-2 text-sm text-white/65">{p.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Videos */}
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <VideoShowcase />
            <div className="mt-8 text-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-navy hover:text-gold"
              >
                View all videos
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <FadeIn>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                  What we offer
                </p>
                <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                  Products & supply
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-gold hover:text-navy"
                >
                  Explore products
                  <ArrowRight className="size-4" />
                </Link>
              </FadeIn>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <FadeIn key={s.id} delay={i * 0.05}>
                  <article className="overflow-hidden rounded-2xl border border-border bg-background">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 25vw"
                      />
                    </div>
                    <div className="bg-navy p-4 text-center">
                      <h3 className="font-heading text-sm font-bold uppercase text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-xs text-white/65">{s.description}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-white/10 bg-navy-deep">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.05} className="text-center">
                <p className="font-heading text-4xl font-black text-white sm:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {s.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Clients */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Client base
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                Current clientele
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
                We proudly serve reputed companies in the casting and alloy
                industry, with strong relationships built on quality and
                reliability.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {clients.map((c, i) => (
                <FadeIn key={c.name} delay={(i % 6) * 0.03}>
                  <div className="flex items-center gap-4 rounded-xl border border-border bg-background px-4 py-4 transition hover:border-gold">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-xs font-bold text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold uppercase text-navy">
                        {c.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{c.place}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Why us + Contact */}
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Why choose KGN Enterprises?
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                Quality you can count on
              </h2>
              <ul className="mt-6 space-y-4">
                {whyUs.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-navy">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Get in touch
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy sm:text-4xl">
                Contact us
              </h2>
              <div className="mt-6 space-y-3">
                <div className="flex gap-3 rounded-xl border border-border bg-white p-4">
                  <User className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      Owner
                    </p>
                    <p className="text-sm font-semibold text-navy">
                      {business.owner}
                    </p>
                  </div>
                </div>
                <a
                  href={business.phoneHref}
                  className="flex gap-3 rounded-xl border border-border bg-white p-4 hover:border-gold"
                >
                  <Phone className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      Mobile
                    </p>
                    <p className="text-sm font-semibold text-navy">
                      {business.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={business.emailHref}
                  className="flex gap-3 rounded-xl border border-border bg-white p-4 hover:border-gold"
                >
                  <Mail className="mt-0.5 size-5 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-navy">
                      {business.email}
                    </p>
                  </div>
                </a>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 rounded-xl border border-border bg-white p-4 hover:border-gold"
                >
                  <MapPin className="mt-0.5 size-5 shrink-0 text-navy" />
                  <div>
                    <p className="text-xs font-bold uppercase text-muted-foreground">
                      Location
                    </p>
                    <p className="text-sm leading-relaxed text-navy">
                      {business.address}
                    </p>
                  </div>
                </a>
              </div>
              <div className="mt-6 rounded-2xl border border-border bg-white p-5">
                <EnquireForm />
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
