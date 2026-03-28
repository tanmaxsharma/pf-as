"use client";

import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "Are you open for new projects?",
    answer:
      "Yes — we're always excited to explore new collaborations. Whether you have a fully formed brief or just a spark of an idea, we'd love to hear from you. Reach out via our contact page and we'll get back to you within 24 hours.",
  },
  {
    id: 2,
    question: "How long has your agency been running for?",
    answer:
      "Pitara Filmz was founded in 2018. Over six years, we've grown from a small passion project into a full-service production studio serving brands, artists, and organisations across India.",
  },
  {
    id: 3,
    question: "Do you currently have career openings?",
    answer:
      "We periodically open positions for talented cinematographers, editors, motion designers, and producers. Follow us on social media or drop your portfolio at hey@pitarafilmz.com — we'll reach out when the right role comes up.",
  },
  {
    id: 4,
    question: "Do you offer discounts for nonprofit companies?",
    answer:
      "Absolutely. We believe storytelling has the power to drive social change. We offer special pricing for nonprofits and social impact organisations — just mention it when you get in touch.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="bg-[var(--cream)]">
      {/* Cream top */}
      <div className="text-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 font-[var(--font-primary)] text-xs font-semibold tracking-wider uppercase text-[rgba(26,16,8,0.35)] mb-4">
          <span className="block w-10 h-px bg-[rgba(26,16,8,0.2)]" />
          FAQ
          <span className="block w-10 h-px bg-[rgba(26,16,8,0.2)]" />
        </div>
        <h2 className="font-[var(--font-display)] font-bold text-[var(--dark)] tracking-tight mb-12 text-3xl md:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>
      </div>

      {/* Dark body */}
      <div className="bg-[var(--dark-section)] py-16 px-4 sm:px-6 lg:px-8">
        {/* Hero row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start max-w-7xl mx-auto mb-14">
          <h3 className="font-[var(--font-display)] font-bold text-[var(--light)] leading-tight tracking-tight text-2xl md:text-3xl lg:text-4xl">
            Do you have{" "}
            <em className="italic text-[rgba(243,238,231,0.5)]">
              more questions?
            </em>
          </h3>
          <p className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.6)] leading-relaxed pt-1">
            We&apos;re an open book. If your question isn&apos;t answered here, drop us a
            line — we&apos;d love to talk through your project and how we can help
            bring it to life.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-7xl mx-auto border-t border-[rgba(243,238,231,0.08)]">
          {faqs.map((item, i) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="border-b border-[rgba(243,238,231,0.08)]"
              >
                <button
                  className={`w-full flex items-center gap-5 bg-none border-none py-7 cursor-pointer text-left transition-colors duration-200 ${
                    isOpen
                      ? "text-[var(--light)]"
                      : "text-[rgba(243,238,231,0.75)] hover:text-[var(--light)]"
                  }`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-[var(--font-primary)] text-xs font-medium tracking-wider flex-shrink-0 min-w-5 transition-colors duration-200 ${
                      isOpen
                        ? "text-orange-600"
                        : "text-[rgba(243,238,231,0.3)]"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-[var(--font-primary)] text-base font-semibold tracking-tight flex-1">
                    {item.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-5 h-5 transition-colors duration-200 ${
                      isOpen
                        ? "text-orange-600"
                        : "text-[rgba(243,238,231,0.3)]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      className="w-full h-full"
                    >
                      {isOpen ? (
                        <line x1="5" y1="12" x2="19" y2="12" />
                      ) : (
                        <>
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </>
                      )}
                    </svg>
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.6)] leading-relaxed pb-7 pl-10 max-w-2xl">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 pt-10 mt-12 border-t border-[rgba(243,238,231,0.08)]">
          <p className="font-[var(--font-primary)] text-sm text-[rgba(243,238,231,0.5)] m-0">
            Still have questions?
          </p>
          <a
            href="/contact"
            className="font-[var(--font-primary)] text-sm font-semibold tracking-wider uppercase text-orange-600 no-underline transition-all duration-200 hover:tracking-widest hover:text-orange-400"
          >
            Get in touch →
          </a>
        </div>
      </div>
    </section>
  );
}
