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
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch gap-20">
        {/* Left */}
        <div className="flex flex-col gap-7">
          {/* Image — fills remaining height */}
          <div className="relative flex-1 min-h-[400px] rounded-2xl overflow-hidden group shadow-xl">
            <Image
              src="/about.jpg"
              alt="Pitara Filmz Studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Badge */}
            <div className="absolute bottom-5 left-5 rounded-full px-5 py-2.5 bg-[rgba(26,16,8,0.85)] backdrop-blur-md border border-[rgba(243,238,231,0.12)]">
              <span className="font-[var(--font-primary)] text-xs font-medium text-[rgba(243,238,231,0.8)] tracking-wide uppercase">
                Est. 2018
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-px rounded-xl overflow-hidden bg-[rgba(26,16,8,0.1)]">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-1 items-center text-center py-5 px-4 bg-[var(--cream)]"
              >
                <span className="font-[var(--font-display)] font-bold text-[var(--dark)] tracking-tight leading-none text-2xl">
                  {s.value}
                </span>
                <span className="font-[var(--font-primary)] text-xs font-medium text-[rgba(26,16,8,0.45)] tracking-wide uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-orange-600 mb-5">
            <span className="block w-7 h-0.5 bg-orange-600" />
            About Us
          </div>

          <h2 className="font-[var(--font-display)] font-bold text-[var(--dark)] leading-tight tracking-tight mb-7 text-3xl md:text-4xl lg:text-5xl">
            Telling stories
            <br />
            <em className="italic text-[rgba(26,16,8,0.55)]">
              the world remembers.
            </em>
          </h2>

          <p className="font-[var(--font-primary)] text-base leading-relaxed text-[rgba(26,16,8,0.6)] mb-4">
            At Pitara Filmz, we believe that the era of intrusive ads is over.
            Right-sized, meaningful stories are what matter to today&apos;s audience.
            We understand this and are experts in creating branded video content
            that speaks to today&apos;s viewers.
          </p>
          <p className="font-[var(--font-primary)] text-base leading-relaxed text-[rgba(26,16,8,0.6)] mb-9">
            We make your brand vision come to life through captivating visuals
            and compelling narratives — the sweet spot between creativity and
            effectiveness.
          </p>

          <div className="flex items-center gap-6 flex-wrap">
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-3.5 bg-[var(--light)] text-cream font-[var(--font-primary)] text-sm font-semibold tracking-wide uppercase rounded-full shadow-lg transition-all duration-300 hover:bg-orange-600 hover:shadow-xl hover:-translate-y-0.5"
            >
              Our Story
            </Link>
            <Link
              href="/work"
              className="relative inline-flex items-center py-3.5 text-[var(--dark)] font-[var(--font-primary)] text-sm font-semibold tracking-wide uppercase transition-colors duration-200 hover:text-orange-600 after:content-[''] after:absolute after:bottom-2.5 after:left-0 after:w-full after:h-px after:bg-[rgba(26,16,8,0.25)] after:transition-colors after:duration-200 hover:after:bg-orange-600"
            >
              See Our Work →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}