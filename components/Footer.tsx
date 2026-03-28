"use client";

import Link from "next/link";

const navLinks = [
  { label: "Works", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "BTS", href: "/bts" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Commercials",
  "Corporate Films",
  "Documentaries",
  "Music Videos",
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* ── CTA Band ── */}
      <div className="bg-[var(--cream)] px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 rounded-2xl bg-[var(--dark)] p-8 lg:p-14">
          <div>
            <p className="font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(243,238,231,0.35)] mb-2.5">
              Start a project
            </p>
            <h2 className="font-[var(--font-display)] font-bold text-[var(--light)] tracking-tight leading-tight text-2xl md:text-3xl lg:text-4xl">
              Ready to tell{" "}
              <em className="italic text-[rgba(243,238,231,0.5)]">
                your story?
              </em>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-9 py-4 bg-orange-600 text-[var(--light)] font-[var(--font-primary)] text-sm font-semibold tracking-wider uppercase rounded-full whitespace-nowrap flex-shrink-0 shadow-xl transition-all duration-300 hover:bg-orange-700 hover:shadow-2xl hover:-translate-y-0.5 hover:gap-4 group"
          >
            Let&apos;s Connect
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="bg-[var(--dark-section)] px-4 sm:px-6 lg:px-8 pt-[4.5rem] pb-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-[rgba(243,238,231,0.07)]">
          {/* Brand */}
          <div>
            <h1 className="font-[var(--font-display)] text-3xl font-bold text-[var(--light)] tracking-tight leading-none mb-4">
              Pitara<em className="italic text-orange-600">Filmz</em>
            </h1>
            <p className="font-[var(--font-primary)] text-sm leading-relaxed text-[rgba(243,238,231,0.35)] mb-6 max-w-xs">
              A full-service video production studio crafting cinematic stories
              from Jabalpur, India.
            </p>
            <div className="flex gap-2.5">
              {[
                {
                  label: "Instagram",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="16"
                      height="16"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="0.5"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  ),
                },
                {
                  label: "YouTube",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="16"
                      height="16"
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
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="16"
                      height="16"
                    >
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[rgba(243,238,231,0.5)] bg-[rgba(243,238,231,0.06)] transition-all duration-200 hover:bg-orange-600 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-[var(--font-primary)] text-xs font-bold tracking-wider uppercase text-[rgba(243,238,231,0.25)] mb-4.5">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.55)] no-underline transition-colors duration-200 hover:text-[var(--light)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-[var(--font-primary)] text-xs font-bold tracking-wider uppercase text-[rgba(243,238,231,0.25)] mb-4.5">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.55)]">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[var(--font-primary)] text-xs font-bold tracking-wider uppercase text-[rgba(243,238,231,0.25)] mb-4.5">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:hey@pitarafilmz.com"
                  className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.55)] no-underline transition-colors duration-200 hover:text-[var(--light)]"
                >
                  hey@pitarafilmz.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919000000000"
                  className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.55)] no-underline transition-colors duration-200 hover:text-[var(--light)]"
                >
                  +91 90000 00000
                </a>
              </li>
              <li>
                <span className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.55)]">
                  Jabalpur, MP, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-[var(--font-primary)] text-xs text-[rgba(243,238,231,0.2)] m-0">
            © 2026 Pitara Filmz. All Rights Reserved.
          </p>
          <div className="flex gap-6 flex-wrap">
            {[
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Disclosures", href: "/disclosures" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-[var(--font-primary)] text-xs text-[rgba(243,238,231,0.2)] no-underline transition-colors duration-200 hover:text-[rgba(243,238,231,0.6)]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
