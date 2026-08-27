import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VideoShowcase } from "@/components/video-showcase";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export const metadata = {
  title: "Videos | KGN Enterprises Plant & Process",
  description:
    "Watch KGN Enterprises silica sand mining, processing, handling and dispatch videos from our plant.",
};

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <WhatsAppFloat />
      <main className="flex-1 pt-[4.5rem]">
        <section className="bg-navy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Videos
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black uppercase sm:text-5xl">
              Plant, process & services
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Detailed footage of our silica sand operations — processing,
              handling and dispatch.
            </p>
          </div>
        </section>
        <section className="bg-background py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <VideoShowcase title="Full video gallery" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
