"use client";

import { FadeIn } from "@/components/fade-in";
import { videos } from "@/lib/data";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

export function VideoShowcase({
  title = "See our plant & process",
  limit,
}: {
  title?: string;
  limit?: number;
}) {
  const list = limit ? videos.slice(0, limit) : videos;
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div>
      <FadeIn className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
          Our work in video
        </p>
        <h2 className="mt-3 font-heading text-3xl font-black uppercase tracking-tight text-navy sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
          Watch silica sand mining, processing, handling and dispatch from KGN
          Enterprises — plant operations in detail.
        </p>
      </FadeIn>

      <FadeIn delay={0.08} className="mt-10">
        <div className="overflow-hidden rounded-2xl border border-border bg-navy shadow-xl">
          <div className="relative aspect-video bg-black">
            <video
              key={list[active]?.src}
              ref={videoRef}
              src={list[active]?.src}
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="metadata"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <p className="font-heading text-sm font-bold uppercase text-gold">
                {list[active]?.title}
              </p>
              <p className="text-sm text-white/65">{list[active]?.caption}</p>
            </div>
            <p className="text-xs text-white/40">
              Video {active + 1} of {list.length}
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v, i) => (
          <FadeIn key={v.src} delay={i * 0.04}>
            <button
              type="button"
              onClick={() => {
                setActive(i);
                window.setTimeout(() => videoRef.current?.play().catch(() => {}), 50);
              }}
              className={`group relative w-full overflow-hidden rounded-xl border text-left transition ${
                active === i
                  ? "border-gold ring-2 ring-gold/40"
                  : "border-border hover:border-gold/50"
              }`}
            >
              <div className="relative aspect-video bg-navy">
                <video
                  src={v.src}
                  muted
                  preload="metadata"
                  className="h-full w-full object-cover opacity-90"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-navy/25 transition group-hover:bg-navy/10">
                  <span className="flex size-10 items-center justify-center rounded-full bg-gold text-navy shadow-lg">
                    <Play className="size-4 fill-navy" />
                  </span>
                </span>
              </div>
              <div className="bg-white px-3 py-2">
                <p className="font-heading text-xs font-bold uppercase text-navy">
                  {v.title}
                </p>
              </div>
            </button>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
