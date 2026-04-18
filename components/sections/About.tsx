"use client";

import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "6+", label: "Years Experience" },
  { value: "40+", label: "Happy Clients" },
];

export default function About() {
  return (
    <section className="bg-[var(--cream)] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-stretch">

          {/* LEFT: Image + Stats */}
          <div className="flex flex-col h-full">
            {/* Image Container */}
            <div className="relative flex-1 min-h-[420px] rounded-3xl overflow-hidden group">
              <Image
                src="/about.jpg"
                alt="Pitara Filmz Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Bottom gradient for badge */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[rgba(26,16,8,0.55)] to-transparent pointer-events-none" />

              {/* Est. badge */}
              <div className="absolute bottom-6 left-6 flex items-center gap-2.5 rounded-full px-5 py-2.5 bg-[rgba(26,16,8,0.75)] backdrop-blur-sm border border-[rgba(243,238,231,0.12)]">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block" />
                <span className="font-[var(--font-primary)] text-[0.65rem] font-semibold text-[rgba(243,238,231,0.8)] tracking-widest uppercase">
                  Est. 2018
                </span>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-6 grid grid-cols-3 divide-x divide-[rgba(26,16,8,0.08)] rounded-2xl border border-[rgba(26,16,8,0.08)] overflow-hidden bg-white">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center text-center py-6 px-4 gap-1"
                >
                  <span className="font-[var(--font-display)] font-bold text-[var(--dark)] text-3xl leading-none tracking-tight">
                    {s.value}
                  </span>
                  <span className="font-[var(--font-primary)] text-[0.65rem] font-semibold text-[rgba(26,16,8,0.45)] tracking-widest uppercase">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="flex flex-col justify-center lg:py-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-7 h-[2px] bg-orange-600 rounded-full" />
              <span className="font-[var(--font-primary)] text-[0.65rem] font-bold tracking-[0.18em] uppercase text-orange-600">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-[var(--font-display)] font-bold text-[var(--dark)] leading-[1.08] tracking-tight mb-8 text-3xl md:text-4xl lg:text-[2.85rem]">
              Telling stories
              <br />
              <em className="italic text-[rgba(26,16,8,0.45)]">the world remembers.</em>
            </h2>

            {/* Body Text */}
            <div className="space-y-6 text-[0.97rem] leading-relaxed text-[rgba(26,16,8,0.62)]">
              <p>
                At Pitara Filmz, we believe the era of intrusive ads is over. 
                Right-sized, meaningful stories are what today&apos;s audiences respond to — 
                and we&apos;ve been crafting exactly that since 2018.
              </p>
              <p>
                We make your brand vision come to life through captivating visuals 
                and compelling narratives — the sweet spot between creativity and effectiveness.
              </p>
            </div>

            {/* Extra Content for Better Balance */}
            <div className="mt-10">
              <div className="flex items-center gap-4 text-sm text-[rgba(26,16,8,0.5)]">
                <div className="flex-1 h-px bg-[rgba(26,16,8,0.1)]" />
                <span className="font-[var(--font-primary)] tracking-widest uppercase text-xs">Our Approach</span>
                <div className="flex-1 h-px bg-[rgba(26,16,8,0.1)]" />
              </div>

              <ul className="mt-6 space-y-4 text-[0.95rem] text-[rgba(26,16,8,0.55)]">
                <li className="flex gap-3">
                  <span className="text-orange-600 mt-1">→</span>
                  <span>Deep understanding of your brand story before we pick up the camera</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-orange-600 mt-1">→</span>
                  <span>Cinematic quality with emotional intelligence</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-orange-600 mt-1">→</span>
                  <span>From concept to final delivery — we handle it all under one roof</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <div className="mt-12">
              <Link
                href="/about"
                className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-full bg-[var(--dark)] text-[var(--cream)] font-[var(--font-primary)] text-[0.78rem] font-bold tracking-[0.14em] uppercase overflow-hidden transition-all duration-300 hover:-translate-y-[2px] hover:shadow-xl hover:shadow-[rgba(26,16,8,0.18)]"
              >
                {/* Hover background */}
                <span className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                <span className="relative z-10">Our Story</span>

                <svg
                  className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}