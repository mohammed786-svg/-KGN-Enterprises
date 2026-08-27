import { FadeIn } from "@/components/fade-in";
import { GradingCharts } from "@/components/grading-charts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { business, processingPoints, whyUs } from "@/lib/data";
import { CheckCircle2, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us | KGN Enterprises",
  description:
    "KGN Enterprises — 21+ years in silica sand mining and processing. Founded by Mr. Hussainsab Gokak, Vaitakwadi / Kasarde, Maharashtra.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1 pt-[4.5rem]">
        <section className="bg-navy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              About us
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black uppercase tracking-tight sm:text-5xl">
              {business.name}
            </h1>
            <p className="mt-4 max-w-2xl text-white/65">{business.tagline}</p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero.jpg"
                  alt="KGN Enterprises facility"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="font-heading text-3xl font-black uppercase text-navy">
                Company overview
              </h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
                {business.overview}
              </p>
              <p className="mt-5 flex items-center gap-2 font-semibold text-navy">
                <User className="size-4 text-gold" />
                Owner: {business.owner}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Office: {business.addressShort}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Plant: {business.plantLocation}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase text-navy hover:bg-gold-dark"
              >
                Contact us
              </Link>
            </FadeIn>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Why choose us
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase text-navy">
                Built on trust & quality
              </h2>
            </FadeIn>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whyUs.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.05}>
                  <div className="rounded-2xl border border-border bg-white p-5">
                    <CheckCircle2 className="size-5 text-gold" />
                    <p className="mt-3 font-heading font-bold text-navy">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-8 text-center">
              <h2 className="font-heading text-3xl font-black uppercase text-navy">
                Processing capabilities
              </h2>
            </FadeIn>
            <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processingPoints.map((p, i) => (
                <FadeIn key={p.title} delay={i * 0.05}>
                  <div className="rounded-2xl border border-border bg-background p-5">
                    <p className="font-heading text-sm font-bold uppercase text-navy">
                      {p.title}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
            <GradingCharts />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
