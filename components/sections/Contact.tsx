"use client";

import { useState } from "react";

export default function Contact() {
  const [agreed, setAgreed] = useState(false);

  return (
    <section className="bg-[var(--cream)] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
        {/* Left */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-orange-600 mb-5">
              <span className="block w-7 h-1.5 bg-orange-600" />
              Get In Touch
            </div>

            <h2 className="font-[var(--font-display)] font-bold text-[var(--dark)] leading-tight tracking-tight mb-5 text-3xl md:text-4xl lg:text-5xl">
              Let&apos;s create
              <br />
              <em className="italic text-[rgba(26,16,8,0.5)]">
                something great.
              </em>
            </h2>
            <p className="font-[var(--font-primary)] text-sm leading-relaxed text-[rgba(26,16,8,0.6)] mb-8 max-w-md">
              We&apos;d love to hear about your project. Fill out the form and we&apos;ll
              get back to you within 24 hours.
            </p>
          </div>

          {/* Google Map — Mumbai, dark-warm tinted */}
          <div
            className="rounded-2xl overflow-hidden mb-8 w-full flex-shrink-0"
            style={{ height: "220px" }}
          >
            <iframe
              title="Pitara Filmz Location – Mumbai"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823352!2d72.74109995!3d19.08219865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "sepia(40%) contrast(1.15) brightness(0.8) saturate(0.7)",
                borderRadius: "16px",
                display: "block",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {[
              {
                icon: "✉",
                title: "Email",
                sub: "We respond within 24 hours.",
                val: "hey@pitarafilmz.com",
                href: "mailto:hey@pitarafilmz.com",
              },
              {
                icon: "☎",
                title: "Phone",
                sub: "Weekdays, 9 AM – 6 PM IST.",
                val: "+91 90000 00000",
                href: "tel:+919000000000",
              },
              {
                icon: "✦",
                title: "Mobile",
                sub: "WhatsApp preferred.",
                val: "+91 80000 00000",
                href: "tel:+918000000000",
              },
              {
                icon: "⊙",
                title: "Office",
                sub: "Jabalpur, Madhya Pradesh.",
                val: "India",
                href: null,
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3.5 items-start">
                <span className="text-base text-orange-600 flex-shrink-0 mt-0.5 leading-none">
                  {item.icon}
                </span>
                <div>
                  <h4 className="font-[var(--font-primary)] text-sm font-bold text-[var(--dark)] mb-1 tracking-tight">
                    {item.title}
                  </h4>
                  <p className="font-[var(--font-primary)] text-xs text-[rgba(26,16,8,0.6)] mb-1.5 leading-relaxed">
                    {item.sub}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-[var(--font-primary)] text-sm font-semibold text-[var(--dark)] no-underline transition-colors duration-200 hover:text-orange-600"
                    >
                      {item.val}
                    </a>
                  ) : (
                    <span className="font-[var(--font-primary)] text-sm font-semibold text-[var(--dark)]">
                      {item.val}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl border border-[rgba(26,16,8,0.06)] p-8 lg:p-10 shadow-xl flex flex-col">
          <h3 className="font-[var(--font-display)] text-2xl font-bold text-[var(--dark)] mb-1.5 tracking-tight">
            Send us a message
          </h3>
          <p className="font-[var(--font-primary)] text-sm text-[rgba(26,16,8,0.6)] mb-7">
            We&apos;ll reply to every inquiry.
          </p>

          <div className="flex flex-col gap-4 flex-1">
            {/* Name row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {["First name *", "Last name *"].map((label, i) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <label className="font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.6)]">
                    {label}
                  </label>
                  <input
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-[rgba(26,16,8,0.1)] bg-[var(--cream)] font-[var(--font-primary)] text-sm text-[var(--dark)] outline-none transition-all duration-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-600/10 focus:bg-white"
                    placeholder={i === 0 ? "Aryan" : "Sharma"}
                  />
                </div>
              ))}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.6)]">
                Email address *
              </label>
              <input
                type="email"
                className="w-full px-4 py-3.5 rounded-xl border-2 border-[rgba(26,16,8,0.1)] bg-[var(--cream)] font-[var(--font-primary)] text-sm text-[var(--dark)] outline-none transition-all duration-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-600/10 focus:bg-white"
                placeholder="you@example.com"
              />
            </div>

            {/* Project type */}
            <div className="flex flex-col gap-1.5">
              <label className="font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.6)]">
                Project type
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border-2 border-[rgba(26,16,8,0.1)] bg-[var(--cream)] font-[var(--font-primary)] text-sm text-[var(--dark)] outline-none transition-all duration-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-600/10 focus:bg-white appearance-none cursor-pointer pr-10 bg-no-repeat"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231a1008' stroke-width='1.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                  backgroundSize: "16px",
                  backgroundPosition: "right 14px center",
                }}
              >
                <option value="">Select a service</option>
                <option>Commercial / Ad Film</option>
                <option>Corporate Film</option>
                <option>Documentary</option>
                <option>Music Video</option>
                <option>Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.6)]">
                Message *
              </label>
              <textarea
                className="w-full flex-1 min-h-[120px] px-4 py-3.5 rounded-2xl border-2 border-[rgba(26,16,8,0.1)] bg-[var(--cream)] font-[var(--font-primary)] text-sm text-[var(--dark)] outline-none transition-all duration-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-600/10 focus:bg-white resize-none leading-relaxed"
                placeholder="Tell us about your project..."
              />
            </div>

            {/* Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="hidden"
              />
              <span
                className={`w-4 h-4 rounded border-2 flex-shrink-0 relative transition-all duration-200 ${
                  agreed
                    ? "bg-orange-600 border-orange-600 after:content-[''] after:absolute after:top-0.5 after:left-1.5 after:w-1 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45"
                    : "border-[rgba(26,16,8,0.3)] bg-transparent"
                }`}
              />
              <span className="font-[var(--font-primary)] text-xs text-[rgba(26,16,8,0.7)]">
                I agree to the{" "}
                <a href="/privacy" className="text-orange-600 hover:underline">
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            {/* Submit */}
            <button
              type="button"
              disabled={!agreed}
              className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-full font-[var(--font-primary)] text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                agreed
                  ? "bg-[var(--dark)] text-[var(--light)] shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-0.5 hover:gap-4 active:translate-y-0 cursor-pointer"
                  : "bg-[var(--dark)] text-[var(--light)] opacity-40 cursor-not-allowed"
              }`}
            >
              Send Message
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 transition-transform duration-200"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}