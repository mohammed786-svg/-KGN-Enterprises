import { FadeIn } from "@/components/fade-in";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { fleet } from "@/lib/data";
import Image from "next/image";

export const metadata = {
  title: "Our Equipment | KGN Enterprises",
  description:
    "Tippers, loaders and site equipment at KGN Enterprises, Vaitakwadi.",
};

export default function FleetPage() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1 pt-[4.5rem]">
        <section className="bg-navy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Our equipment
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black uppercase sm:text-5xl">
              Modern &amp; well maintained equipment
            </h1>
          </div>
        </section>
        <section className="bg-navy-deep py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {fleet.map((v, i) => (
              <FadeIn key={v.id} delay={i * 0.05}>
                <article className="overflow-hidden rounded-2xl border border-white/15">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={v.image}
                      alt={v.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <div className="bg-navy px-4 py-4 text-center">
                    <p className="font-heading text-sm font-bold uppercase text-white">
                      {v.title}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
