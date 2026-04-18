"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home",    href: "/" },
  { label: "About",   href: "/about" },
  { label: "Work",    href: "/work" },
  { label: "BTS",     href: "/bts" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [visible,  setVisible]    = useState(true);
  const [scrolled, setScrolled]   = useState(false);
  const lastScrollY = useRef(0);

  /* ── scroll hide/show ── */
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      if (currentY < 80)                          setVisible(true);
      else if (currentY > lastScrollY.current + 6) setVisible(false);
      else if (currentY < lastScrollY.current - 6) setVisible(true);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── body scroll lock ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ══════════════════════════════
          NAVBAR BAR
      ══════════════════════════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-4 sm:px-6 lg:px-10 h-16 transition-transform duration-500 ease-out will-change-transform ${
          scrolled
            ? "shadow-lg border-b border-[rgba(26,16,8,0.06)] backdrop-blur-xl bg-[rgba(243,238,231,0.94)]"
            : "border-b border-transparent bg-[rgba(243,238,231,0.92)] backdrop-blur-xl"
        } ${!visible ? "-translate-y-full" : "translate-y-0"}`}
      >
        {/* Left — Hamburger / Close (same slot) */}
        <button
          className="flex items-center gap-3 p-1.5 group min-w-20 ml-2 sm:ml-6 lg:ml-10"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {/* Icon wrapper — flips between hamburger & X */}
          <span className="relative flex flex-col gap-1.5 w-6 h-[18px]">
            {/* top bar: rotates to \ */}
            <span
              className={`absolute top-0 left-0 block w-6 h-0.5 rounded-sm bg-[var(--dark)] transition-all duration-400 ease-in-out ${
                menuOpen ? "rotate-45 top-[8px]" : "rotate-0 top-0 group-hover:scale-x-75 origin-left"
              }`}
            />
            {/* mid bar: fades out */}
            <span
              className={`absolute top-[8px] left-0 block w-6 h-0.5 rounded-sm bg-[var(--dark)] transition-all duration-300 ease-in-out ${
                menuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
              }`}
            />
            {/* bottom bar: rotates to / */}
            <span
              className={`absolute left-0 block h-0.5 rounded-sm bg-[var(--dark)] transition-all duration-400 ease-in-out ${
                menuOpen
                  ? "w-6 -rotate-45 top-[8px]"
                  : "w-3.5 rotate-0 top-[16px] group-hover:w-6"
              }`}
            />
          </span>

          {/* Label flips Menu ↔ Close */}
          <span className="font-[var(--font-primary)] text-xs font-medium tracking-wider uppercase text-[var(--dark)] leading-none hidden sm:block w-10 text-left transition-opacity duration-200">
            {menuOpen ? "Close" : "Menu"}
          </span>
        </button>

        {/* Center — Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 leading-none z-10"
          aria-label="Pitara Filmz Home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/pitara_logo.png"
            alt="Pitara Filmz"
            width={140}
            height={56}
            priority
            className="object-contain h-11 w-auto"
          />
        </Link>

        {/* Right — CTA */}
        <Link
          href="/contact"
          className="relative font-[var(--font-primary)] text-xs font-medium tracking-wider uppercase text-[var(--dark)] py-2 min-w-20 text-right after:content-[''] after:absolute after:bottom-1.5 after:left-0 after:w-0 after:h-px after:bg-orange-600 after:transition-all after:duration-300 hover:after:w-full"
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s Connect
        </Link>
      </header>

      {/* ══════════════════════════════
          OVERLAY MENU
          — opens: wipe down (inset 0 0 0% 0 → inset 0 0 0 0)
          — closes: wipe up  (inset 0 0 0 0 → inset 0 0 100% 0)
      ══════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[100] bg-[var(--dark-section)] flex flex-col items-start justify-center px-8 lg:px-[8vw] ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          /* 
            Two different animations needed:
            OPEN  = top clips away downward: inset(100% 0 0 0) → inset(0% 0 0 0)
            CLOSE = bottom clips away upward: inset(0 0 0% 0) → inset(0 0 100% 0)
            We achieve this by toggling animationName
          */
          animation: menuOpen
            ? "menuWipeDown 0.7s cubic-bezier(0.77,0,0.18,1) forwards"
            : "menuWipeUp 0.7s cubic-bezier(0.77,0,0.18,1) forwards",
          visibility: menuOpen ? "visible" : "hidden",
          transition: "visibility 0s linear " + (menuOpen ? "0s" : "0.75s"),
        }}
      >
        {/* Nav Links */}
        <nav className="flex flex-col w-full mt-4">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-baseline gap-5 no-underline py-5 border-b border-[rgba(243,238,231,0.08)] overflow-hidden relative group"
              style={{
                opacity:    menuOpen ? 1 : 0,
                transform:  menuOpen ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.5s ease, transform 0.5s ease`,
                transitionDelay: menuOpen ? `${i * 0.07 + 0.18}s` : "0s",
              }}
              onClick={() => setMenuOpen(false)}
            >
              <span className="font-[var(--font-primary)] text-xs text-[rgba(243,238,231,0.25)] tracking-wider min-w-6 transition-colors duration-200 group-hover:text-orange-600">
                0{i + 1}
              </span>
              <span className="font-[var(--font-display)] italic text-[rgba(243,238,231,0.85)] flex-1 tracking-tight transition-all duration-300 group-hover:text-[var(--light)] group-hover:tracking-wide text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Overlay Footer */}
<div
  className="absolute bottom-9 left-8 right-8 lg:left-[8vw] lg:right-[8vw] flex items-center justify-between"
  style={{
    opacity: menuOpen ? 1 : 0,
    transition: "opacity 0.4s ease",
    transitionDelay: menuOpen ? "0.52s" : "0s",
  }}
>
  <p className="font-[var(--font-display)] italic text-sm text-[rgba(243,238,231,0.25)] tracking-wide">
    Every frame tells a story.
  </p>

  <div className="flex gap-5 items-center">
    {/* Instagram */}
    <a href="#" aria-label="Instagram" className="text-[rgba(243,238,231,0.3)] transition-colors duration-200 hover:text-orange-500">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    </a>

    {/* YouTube */}
    <a href="#" aria-label="YouTube" className="text-[rgba(243,238,231,0.3)] transition-colors duration-200 hover:text-orange-500">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47a2.78 2.78 0 00-1.95 1.95A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="currentColor" stroke="none" />
      </svg>
    </a>

    {/* LinkedIn */}
    <a href="#" aria-label="LinkedIn" className="text-[rgba(243,238,231,0.3)] transition-colors duration-200 hover:text-orange-500">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <line x1="8" y1="11" x2="8" y2="16" />
        <line x1="8" y1="8" x2="8" y2="8.01" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 16v-5M12 11a3 3 0 016 0v5" />
      </svg>
    </a>
  </div>
</div>
      </div>
      <style>{`
        @keyframes menuWipeDown {
          from { clip-path: inset(0 0 100% 0); }
          to   { clip-path: inset(0 0 0%   0); }
        }
        @keyframes menuWipeUp {
          from { clip-path: inset(0 0 0%   0); }
          to   { clip-path: inset(0 0 100% 0); }
        }
      `}</style>
    </>
  );
}