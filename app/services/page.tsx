import { FadeIn } from "@/components/fade-in";
import { GradingCharts } from "@/components/grading-charts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { sandGrades, services } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Products | KGN Enterprises Silica Sand",
  description:
    "White class and half white & amber red silica sand. AFS coarse, medium and fine grades. Dry & wet sand supply.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1 pt-[4.5rem]">
        <section className="bg-navy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Products
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black uppercase sm:text-5xl">
              Graded silica sand
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Two specialized grades, processed at our modern plant to foundry
              standards.
            </p>
          </div>
        </section>

        <section className="bg-background py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {sandGrades.map((g, i) => (
                <FadeIn key={g.id} delay={i * 0.06}>
                  <article className="overflow-hidden rounded-2xl border border-border bg-white">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="bg-navy p-6">
                      <h2 className="font-heading text-xl font-bold uppercase text-white">
                        {g.title}
                      </h2>
                      <p className="mt-2 text-sm text-white/65">{g.description}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <FadeIn key={s.id} delay={i * 0.05}>
                  <article
                    id={s.id}
                    className="scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-white"
                  >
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

            <div className="mt-16">
              <FadeIn className="mb-8 text-center">
                <h2 className="font-heading text-3xl font-black uppercase text-navy">
                  Grading specifications
                </h2>
              </FadeIn>
              <GradingCharts />
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase text-navy hover:bg-gold-dark"
              >
                Request a quote
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
