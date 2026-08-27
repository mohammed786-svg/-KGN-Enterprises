import { business, navLinks, services } from "@/lib/data";
import { Mail, MapPin, Phone, User } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg font-black">
              <span className="text-gold">KG</span>
              <span className="text-white">N</span>
            </span>
            <span className="font-heading text-sm font-bold uppercase">
              {business.name}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            Silica sand mining & processing — 21+ years supplying graded sand
            for foundry and industrial applications.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-white/70">
            <User className="size-4 text-gold" />
            Owner: {business.owner}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Quick links
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-white/70 hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Products
          </p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="text-sm text-white/70 hover:text-gold"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Contact
          </p>
          <a
            href={business.phoneHref}
            className="mt-4 flex items-center gap-2 text-sm text-white/70 hover:text-gold"
          >
            <Phone className="size-4 text-gold" />
            {business.phone}
          </a>
          <a
            href={business.emailHref}
            className="mt-3 flex items-center gap-2 text-sm text-white/70 hover:text-gold"
          >
            <Mail className="size-4 text-gold" />
            {business.email}
          </a>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex gap-2 text-sm text-white/70 hover:text-white"
          >
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            {business.addressShort}
          </a>
        </div>
      </div>
      <div className="bg-gold py-3 text-center text-xs font-semibold text-navy">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
