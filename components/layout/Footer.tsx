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
    <>
      <style>{`

        /* ════════════════════════════════
           CTA BAND
        ════════════════════════════════ */
        .pf-cta-wrap {
          background: var(--cream);
          padding: 0 32px 48px;
        }
        .pf-cta-band {
          max-width: 1280px;
          margin: 0 auto;
          background: #1a1008;
          border-radius: 18px;
          padding: 28px 36px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          position: relative;
          overflow: hidden;
        }
        /* subtle right-side glow */
        .pf-cta-band::after {
          content: '';
          position: absolute;
          right: -40px;
          top: 50%;
          transform: translateY(-50%);
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(234,88,12,0.10) 0%, transparent 70%);
          pointer-events: none;
        }

        .pf-cta-left {
          display: flex;
          flex-direction: column;
          gap: 5px;
          position: relative;
          z-index: 1;
        }
        .pf-cta-eyebrow {
          font-family: var(--font-primary);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(243,238,231,0.3);
        }
        .pf-cta-heading {
          font-family: var(--font-display);
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 700;
          color: #f3eee7;
          letter-spacing: -0.02em;
          line-height: 1.15;
          margin: 0;
        }
        .pf-cta-heading em {
          font-style: italic;
          color: rgba(243,238,231,0.45);
        }

        .pf-cta-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
        }
        .pf-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 28px;
          background: #ea580c;
          color: #fff;
          font-family: var(--font-primary);
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          border-radius: 100px;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 6px 24px rgba(234,88,12,0.30);
          transition: background 0.22s ease, transform 0.2s ease, box-shadow 0.22s ease, gap 0.2s ease;
        }
        .pf-cta-btn:hover {
          background: #c2410c;
          transform: translateY(-1px);
          box-shadow: 0 10px 32px rgba(234,88,12,0.40);
          gap: 14px;
        }
        .pf-cta-btn svg { transition: transform 0.2s ease; }
        .pf-cta-btn:hover svg { transform: translateX(2px); }

        .pf-cta-note {
          font-family: var(--font-primary);
          font-size: 10px;
          color: rgba(243,238,231,0.22);
          letter-spacing: 0.03em;
          
        }

        /* ════════════════════════════════
           FOOTER BODY
        ════════════════════════════════ */
        .pf-footer {
          background: #0d0d0d;
          position: relative;
        }
        /* noise texture */
        .pf-footer::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
        }
        .pf-footer-inner {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          padding: 60px 32px 0;
        }

        /* grid */
        .pf-footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.3fr;
          gap: 48px 32px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(243,238,231,0.06);
        }

        /* brand */
        .pf-logo {
          height: 38px;
          width: auto;
          object-fit: contain;
          display: block;
          margin-bottom: 14px;
        }
        .pf-brand-desc {
          font-family: var(--font-primary);
          font-size: 12.5px;
          line-height: 1.75;
          color: rgba(243,238,231,0.32);
          max-width: 210px;
          margin-bottom: 22px;
        }

        /* availability pill */
        .pf-avail {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 100px;
          background: rgba(34,197,94,0.07);
          border: 1px solid rgba(34,197,94,0.14);
          margin-bottom: 20px;
        }
        .pf-avail-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 6px rgba(34,197,94,0.55);
          flex-shrink: 0;
        }
        .pf-avail-text {
          font-family: var(--font-primary);
          font-size: 10.5px;
          color: rgba(34,197,94,0.65);
          letter-spacing: 0.04em;
        }

        /* socials */
        .pf-socials { display: flex; gap: 7px; }
        .pf-social-btn {
          width: 33px;
          height: 33px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(243,238,231,0.38);
          background: rgba(243,238,231,0.05);
          border: 1px solid rgba(243,238,231,0.07);
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
        }
        .pf-social-btn:hover {
          background: #ea580c;
          color: #fff;
          border-color: #ea580c;
          transform: translateY(-2px);
        }

        /* column title */
        .pf-col-title {
          font-family: var(--font-primary);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(243,238,231,0.2);
          margin: 0 0 18px 0;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(243,238,231,0.06);
        }

        /* links */
        .pf-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pf-link {
          font-family: var(--font-primary);
          font-size: 13px;
          color: rgba(243,238,231,0.42);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0;
          transition: color 0.2s, padding-left 0.2s;
          padding-left: 0;
        }
        .pf-link:hover {
          color: rgba(243,238,231,0.85);
          padding-left: 4px;
        }
        .pf-plain {
          font-family: var(--font-primary);
          font-size: 13px;
          color: rgba(243,238,231,0.35);
        }

        /* bottom bar */
        .pf-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 18px 0 22px;
        }
        .pf-copy {
          font-family: var(--font-primary);
          font-size: 11px;
          color: rgba(243,238,231,0.15);
        }
        .pf-legal { display: flex; gap: 20px; flex-wrap: wrap; }
        .pf-legal-link {
          font-family: var(--font-primary);
          font-size: 11px;
          color: rgba(243,238,231,0.18);
          text-decoration: none;
          transition: color 0.2s;
        }
        .pf-legal-link:hover { color: rgba(243,238,231,0.5); }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .pf-cta-wrap { padding: 0 16px 36px; }
          .pf-cta-band {
            padding: 22px 20px;
            border-radius: 14px;
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
          }
          .pf-cta-right { align-items: flex-start; }
          .pf-cta-heading { font-size: 22px; }

          .pf-footer-inner { padding: 44px 16px 0; }
          .pf-footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px 20px;
          }
          .pf-brand-col { grid-column: 1 / -1; }
          .pf-brand-desc { max-width: 100%; }
        }
        @media (max-width: 420px) {
          .pf-footer-grid { grid-template-columns: 1fr; }
          .pf-brand-col { grid-column: auto; }
        }
      `}</style>

      <footer className="w-full">
        {/* ══════════════════════════
            CTA BAND — slim & original
        ══════════════════════════ */}
        <div className="pf-cta-wrap">
          <div className="pf-cta-band">
            <div className="pf-cta-left">
              <p className="pf-cta-eyebrow">Start a project</p>
              <h2 className="pf-cta-heading">
                Ready to tell <em>your story?</em>
              </h2>
            </div>

            <div className="pf-cta-right">
              <Link href="/contact" className="pf-cta-btn">
                Let&apos;s Connect
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="13"
                  height="13"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <span className="pf-cta-note">Response within 24 hours</span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════
            MAIN FOOTER
        ══════════════════════════ */}
        <div className="pf-footer">
          <div className="pf-footer-inner">
            <div className="pf-footer-grid">
              {/* ── Brand ── */}
              <div className="pf-brand-col">
                <Image
                  src="https://res.cloudinary.com/dyslyp0if/image/upload/v1776341827/pitara_logo_oyr31i.png"
                  alt="Pitara Filmz"
                  width={130}
                  height={38}
                  className="pf-logo"
                />
                <p className="pf-brand-desc">
                  A full-service video production studio crafting cinematic
                  stories from Jabalpur, India.
                </p>

                {/* Availability */}
                <div className="pf-avail">
                  <span className="pf-avail-dot" />
                  <span className="pf-avail-text">Available for projects</span>
                </div>

                {/* Socials */}
                <div className="pf-socials">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="pf-social-btn"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* ── Navigation ── */}
              <div>
                <p className="pf-col-title">Navigate</p>
                <ul className="pf-list">
                  {navLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="pf-link">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Services ── */}
              <div>
                <p className="pf-col-title">Services</p>
                <ul className="pf-list">
                  {services.map((s) => (
                    <li key={s}>
                      <span className="pf-plain">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Contact ── */}
              <div>
                <p className="pf-col-title">Contact</p>
                <ul className="pf-list">
                  <li>
                    <a href="mailto:hey@pitarafilmz.com" className="pf-link">
                      hey@pitarafilmz.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919000000000" className="pf-link">
                      +91 90000 00000
                    </a>
                  </li>
                  <li>
                    <span className="pf-plain">Jabalpur, MP, India</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="pf-bottom">
              <p className="pf-copy">
                © 2026 Pitara Filmz. All Rights Reserved.
              </p>
              <div className="pf-legal">
                {[
                  { label: "Terms & Conditions", href: "/terms" },
                  { label: "Privacy Policy", href: "/privacy" },
                  { label: "Disclosures", href: "/disclosures" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="pf-legal-link">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
