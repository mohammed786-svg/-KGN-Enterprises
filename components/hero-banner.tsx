"use client";

import { business } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroBanner({ ready = true }: { ready?: boolean }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy pt-[4.5rem]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="KGN Enterprises silica sand plant and yard"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial={ready ? { opacity: 0, y: 28 } : false}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-gold">
            {business.years} years · Silica sand mining & processing
          </p>
          <h1 className="font-heading text-[clamp(1.85rem,5.2vw,3.5rem)] font-black uppercase leading-[1.08] tracking-tight text-white">
            <span className="text-gold">Graded silica sand</span> for foundry
            &amp; industrial applications
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/75 sm:text-lg">
            {business.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy transition hover:bg-gold-dark"
            >
              Our products
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-navy"
            >
              Watch videos
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
