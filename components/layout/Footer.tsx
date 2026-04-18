"use client";

import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Works", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "BTS", href: "/bts" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Pre-Production",
  "Production",
  "Post-Production",
  "Voice Production",
];

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="15"
        height="15"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="15"
        height="15"
      >
        <path d="M22.54 6.42a2.78 2.78 0 00-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 001.46 6.42C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 001.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 001.94-1.96C23 15.86 23 12 23 12s0-3.86-.46-5.58z" />
        <polygon
          points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="15"
        height="15"
      >
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* CTA BAND */}
      <div className="bg-[#f3eee7] py-0 px-8 pb-12 md:px-4 md:pb-9">
        <div className="max-w-[1280px] mx-auto bg-[#1a1008] rounded-[18px] px-9 py-7 flex items-center justify-between gap-6 relative overflow-hidden md:flex-col md:items-start md:gap-5 md:px-5 md:py-6 md:rounded-[14px]">
          {/* Subtle right-side glow */}
          <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.10)_0%,transparent_70%)] pointer-events-none" />

          {/* Left Content */}
          <div className="relative z-10 flex flex-col gap-1.5">
            <p className="font-primary text-[10px] font-bold tracking-[0.2em] uppercase text-[#f3eee7]/30">
              Start a project
            </p>
            <h2 className="font-display text-[clamp(22px,3vw,32px)] font-bold text-[#f3eee7] tracking-[-0.02em] leading-[1.15] m-0">
              Ready to tell <em className="italic text-[#f3eee7]/45">your story?</em>
            </h2>
          </div>

          {/* Right Content */}
          <div className="relative z-10 flex flex-col items-end gap-2 md:items-start flex-shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-[13px] bg-[#ea580c] text-white font-primary text-[10.5px] font-bold tracking-[0.16em] uppercase rounded-full shadow-[0_6px_24px_rgba(234,88,12,0.30)] transition-all duration-200 hover:bg-[#c2410c] hover:-translate-y-px hover:shadow-[0_10px_32px_rgba(234,88,12,0.40)] hover:gap-3.5"
            >
              Let&apos;s Connect
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[13px] h-[13px] transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <span className="font-primary text-[10px] text-[#f3eee7]/22 tracking-[0.03em]">
              Response within 24 hours
            </span>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="bg-[#0d0d0d] relative">
        {/* Noise Texture Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-8 pt-15 pb-0 md:px-4 md:pt-11">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.3fr] gap-x-8 gap-y-12 pb-12 border-b border-[#f3eee7]/6">
            {/* Brand Column */}
            <div className="lg:col-span-1 md:col-span-2">
              <Image
                src="https://res.cloudinary.com/dyslyp0if/image/upload/v1776341827/pitara_logo_oyr31i.png"
                alt="Pitara Filmz"
                width={130}
                height={38}
                className="h-[38px] w-auto object-contain block mb-3.5"
              />

              <p className="font-primary text-[12.5px] leading-[1.75] text-[#f3eee7]/32 max-w-[210px] mb-6 md:max-w-full">
                A full-service video production studio crafting <br /> cinematic stories from M.P, India.
              </p>

              {/* Availability */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#22c55e]/7 border border-[#22c55e]/14 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.55)]" />
                <span className="font-primary text-[10.5px] text-[#22c55e]/65 tracking-[0.04em]">
                  Available for projects
                </span>
              </div>

              {/* Socials */}
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-[33px] h-[33px] rounded-[9px] flex items-center justify-center text-[#f3eee7]/38 bg-[#f3eee7]/5 border border-[#f3eee7]/7 hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigate */}
            <div>
              <p className="font-primary text-[10px] font-bold tracking-[0.18em] uppercase text-[#f3eee7]/20 mb-4.5 pb-2.5 border-b border-[#f3eee7]/6">
                Navigate
              </p>
              <ul className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-primary text-[13px] text-[#f3eee7]/42 hover:text-[#f3eee7]/85 transition-all duration-200 hover:pl-1"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <p className="font-primary text-[10px] font-bold tracking-[0.18em] uppercase text-[#f3eee7]/20 mb-4.5 pb-2.5 border-b border-[#f3eee7]/6">
                Services
              </p>
              <ul className="flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s}>
                    <span className="font-primary text-[13px] text-[#f3eee7]/35">
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="font-primary text-[10px] font-bold tracking-[0.18em] uppercase text-[#f3eee7]/20 mb-4.5 pb-2.5 border-b border-[#f3eee7]/6">
                Contact
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="mailto:hey@pitarafilmz.com"
                    className="font-primary text-[13px] text-[#f3eee7]/42 hover:text-[#f3eee7]/85 transition-all duration-200 hover:pl-1"
                  >
                    hey@pitarafilmz.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919000000000"
                    className="font-primary text-[13px] text-[#f3eee7]/42 hover:text-[#f3eee7]/85 transition-all duration-200 hover:pl-1"
                  >
                    +91 8319194345
                  </a>
                </li>
                <li>
                  <span className="font-primary text-[13px] text-[#f3eee7]/35">
                    Jabalpur, MP, India
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between flex-wrap gap-3 py-4.5 pb-6">
            <p className="font-primary text-[11px] text-[#f3eee7]/15">
              © 2026 Pitara Filmz. All Rights Reserved.
            </p>

            <div className="flex gap-5 flex-wrap">
              {[
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Disclosures", href: "/disclosures" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-primary text-[11px] text-[#f3eee7]/18 hover:text-[#f3eee7]/50 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}