"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    id: "01",
    title: "Pre-Production & Strategy",
    description:
      "We craft high-impact commercial films that stop the scroll and move people to act. From concept to final cut, every frame is engineered to sell — not just look good.",
    image: "/pre.jpg",
    tags: ["Brand Films", "TVC", "Digital Ads"],
    href: "/services/commercials",
  },
  {
    id: "02",
    title: "Production & Direction",
    description:
      "Behind every great company is a story worth telling. We translate your vision, culture, and milestones into compelling visual narratives that build trust and authority.",
    image: "/prod.jpg",
    tags: ["Brand Stories", "Event Coverage", "Internal Films"],
    href: "/services/corporate",
  },
  {
    id: "03",
    title: "Post-Production & AI Editing",
    description:
      "Truth, told beautifully. We dive deep into subjects that matter — people, places, movements — and bring them to life with cinematic honesty and emotional depth.",
    image: "/post.jpg",
    tags: ["Short Docs", "Feature Docs", "Social Impact"],
    href: "/services/documentary",
  },
  {
    id: "04",
    title: "Audio & Voice Production",
    description:
      "Where sound becomes sight. We collaborate closely with artists to build visual worlds that amplify the emotion, energy, and identity of every track.",
    image: "/voice.jpg",
    tags: ["Narrative", "Performance", "Concept Art"],
    href: "/services/music-videos",
  },
];

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch(
      window.matchMedia("(hover: none) and (pointer: coarse)").matches
    );
  }, []);
  return isTouch;
}

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isTouch = useIsTouchDevice();

  const handleRowClick = (i: number) => {
    if (!isTouch) return;
    setActiveIndex((prev) => (prev === i ? null : i));
  };

  const handleMouseEnter = (i: number) => {
    if (isTouch) return;
    setActiveIndex(i);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setActiveIndex(null);
  };

  return (
    <section
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--dark-section, #0d0d0d)" }}
    >
      {/* Grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Ambient glow — top left */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.035]"
        style={{
          background:
            "radial-gradient(circle, #ea580c 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-end pb-14 sm:pb-16 lg:pb-20 border-b border-[rgba(243,238,231,0.06)]">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-6 h-px bg-orange-600" />
              <span
                className="font-semibold tracking-[0.2em] uppercase text-orange-600"
                style={{ fontSize: "11px", fontFamily: "var(--font-primary)" }}
              >
                What We Do
              </span>
            </div>

            <h2
              style={{ fontFamily: "var(--font-display)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
            >
              <span
                className="block font-bold"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  color: "rgba(243,238,231,0.92)",
                }}
              >
                Services that bring
              </span>
              <em
                className="block font-normal italic"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  color: "rgba(243,238,231,0.3)",
                }}
              >
                stories to life
              </em>
            </h2>
          </div>

          <p
            className="leading-[1.8] lg:justify-self-end lg:self-end lg:max-w-sm"
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "clamp(13px, 1.1vw, 14px)",
              color: "rgba(243,238,231,0.3)",
            }}
          >
            We are a full-service video production studio based in Jabalpur, M.P.
            From concept to delivery, we handle every frame with intention,
            craft, and cinematic precision.
          </p>
        </div>

        {/* ── ACCORDION ── */}
        <div>
          {services.map((service, i) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={i}
              isActive={activeIndex === i}
              isTouch={isTouch}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleRowClick(i)}
            />
          ))}
        </div>

        {/* ── BOTTOM CTA ── */}
        <div className="mt-14 sm:mt-16 flex items-center justify-between border-t border-[rgba(243,238,231,0.06)] pt-8">
          <p
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "clamp(11px, 1vw, 13px)",
              color: "rgba(243,238,231,0.2)",
              letterSpacing: "0.04em",
            }}
          >
            Have a project in mind?
          </p>
          <Link
            href="/contact"
            className="group flex items-center gap-3 no-underline transition-all duration-300"
          >
            <span
              className="font-semibold tracking-[0.18em] uppercase text-orange-600"
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "12px",
              }}
            >
              Let&apos;s Talk
            </span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-orange-600 text-orange-600 text-sm transition-all duration-300 group-hover:bg-orange-600 group-hover:text-black">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Individual Service Row ── */
type ServiceRowProps = {
  service: (typeof services)[0];
  index: number;
  isActive: boolean;
  isTouch: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
};

function ServiceRow({
  service,
  isActive,
  isTouch,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: ServiceRowProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      if (contentRef.current) setHeight(contentRef.current.scrollHeight);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div
      className="border-b border-[rgba(243,238,231,0.06)]"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{ cursor: isTouch ? "pointer" : "default" }}
    >
      {/* ── Row header ── */}
      <div
        className={`flex items-center justify-between transition-all duration-500 ${
          isActive ? "pt-7 pb-4 sm:pt-8 sm:pb-5" : "py-6 sm:py-7 lg:py-8"
        }`}
      >
        <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
          {/* Number */}
          <span
            className="flex-shrink-0 font-medium tracking-wider transition-colors duration-300"
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "12px",
              color: isActive ? "#ea580c" : "rgba(243,238,231,0.15)",
            }}
          >
            {service.id}
          </span>

          {/* Title */}
          <h3
            className="font-bold tracking-tight transition-all duration-500 leading-none min-w-0"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.4rem, 3.2vw, 2.75rem)",
              color: isActive
                ? "rgba(243,238,231,0.95)"
                : "rgba(243,238,231,0.22)",
              letterSpacing: isActive ? "-0.025em" : "-0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Arrow */}
        <div
          className="flex-shrink-0 ml-4 transition-all duration-500"
          style={{
            color: isActive ? "#ea580c" : "rgba(243,238,231,0.12)",
            transform: isActive ? "rotate(0deg)" : "rotate(-45deg)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5 sm:w-6 sm:h-6"
          >
            <path
              d="M7 17L17 7M17 7H7M17 7v10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* ── Expandable Panel ── */}
      <div
        style={{
          height: isActive ? height : 0,
          overflow: "hidden",
          transition: "height 0.6s cubic-bezier(0.77,0,0.18,1)",
        }}
      >
        <div ref={contentRef}>
          {/*
           * KEY LAYOUT CHANGE:
           * Two equal columns side-by-side.
           * Left: text content. Right: image card — same natural height as left.
           * Image fills the card via object-cover; no forced aspect-ratio override.
           */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch pb-8 sm:pb-10 lg:pb-12">

            {/* ── LEFT: Text Content ── */}
            <div
              className="flex flex-col gap-5 sm:gap-6 justify-between"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateY(0)" : "translateY(14px)",
                transition: "opacity 0.45s ease, transform 0.45s ease",
                transitionDelay: isActive ? "0.18s" : "0s",
              }}
            >
              {/* Description */}
              <p
                className="leading-[1.85]"
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "clamp(13px, 1.1vw, 14px)",
                  color: "rgba(243,238,231,0.42)",
                }}
              >
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-medium tracking-[0.12em] uppercase border rounded-full px-3.5 py-1.5 transition-all duration-200 hover:border-orange-600 hover:text-orange-600"
                    style={{
                      fontFamily: "var(--font-primary)",
                      fontSize: "10px",
                      color: "rgba(243,238,231,0.28)",
                      borderColor: "rgba(243,238,231,0.1)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={service.href}
                className="group inline-flex items-center gap-2.5 no-underline w-fit transition-all duration-200 hover:gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <span
                  className="font-semibold tracking-[0.16em] uppercase text-orange-600"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "11px",
                  }}
                >
                  Explore Service
                </span>
                <span className="text-orange-600 transition-transform duration-200 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </div>

            {/* ── RIGHT: Image Card — matches left column height ── */}
            <div
              className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl"
              style={{
                /*
                 * minHeight prevents card from collapsing on mobile.
                 * On desktop the grid stretch handles equal height automatically.
                 */
                minHeight: "220px",
                backgroundColor: "rgba(243,238,231,0.04)",
                opacity: isActive ? 1 : 0,
                transform: isActive ? "scale(1)" : "scale(0.96)",
                transition: "opacity 0.5s ease, transform 0.5s ease",
                transitionDelay: isActive ? "0.1s" : "0s",
              }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={{
                  transition: "transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)",
                  transform: isActive ? "scale(1.04)" : "scale(1)",
                }}
              />

              {/* Cinematic vignette */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)",
                }}
              />

              {/* Subtle left-edge fade to blend with text on lg */}
              <div
                className="absolute inset-y-0 left-0 w-12 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(to right, rgba(13,13,13,0.3), transparent)",
                }}
              />

              {/* Service label pill */}
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                <span
                  className="font-semibold tracking-[0.18em] uppercase rounded-full px-3 py-1.5 backdrop-blur-sm"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "9px",
                    color: "rgba(243,238,231,0.5)",
                    backgroundColor: "rgba(0,0,0,0.35)",
                    border: "1px solid rgba(243,238,231,0.08)",
                  }}
                >
                  {service.title}
                </span>
              </div>

              {/* Orange accent line — top edge */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(234,88,12,0.5), transparent)",
                  opacity: isActive ? 1 : 0,
                  transition: "opacity 0.6s ease",
                  transitionDelay: "0.35s",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}