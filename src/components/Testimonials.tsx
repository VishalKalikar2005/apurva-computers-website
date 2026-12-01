"use client";

import { useState } from "react";
import { Quote, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { BUSINESS_CONFIG, CUSTOMER_REVIEWS } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

const INITIAL_VISIBLE_COUNT = 6;

export function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll
    ? CUSTOMER_REVIEWS
    : CUSTOMER_REVIEWS.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      id="reviews"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                Customer Experiences
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
                Trusted by Customers. Proven Through Experience.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Real experiences from customers who trust Apurva Computers &amp;
                Laptops for their computer repair needs.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Curated customer feedback summaries. Ratings and live review
                totals are not represented by these cards.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1324] shadow-xs transition-colors hover:border-sky-300 hover:bg-sky-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <span>Read More Reviews on Google</span>
                <ExternalLink
                  className="h-4 w-4 text-sky-600"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review, index) => (
            <Reveal
              key={review.id}
              delay={Math.min(index, 5) * 0.04}
              className="h-full"
            >
              <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(11,19,36,0.03)] transition-colors duration-200 hover:border-sky-200">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-md border border-sky-100 bg-sky-50/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-sky-800">
                      {review.highlight}
                    </span>
                    <Quote
                      className="h-4 w-4 shrink-0 text-slate-300"
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-5 border-t border-slate-100 pt-3.5">
                  <p className="font-[family-name:var(--font-jakarta)] text-sm font-semibold text-[#0B1324]">
                    {review.name}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 cursor-pointer"
          >
            {showAll ? (
              <>
                <span>Show Fewer Stories</span>
                <ChevronUp className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>
                  Show All Customer Stories ({CUSTOMER_REVIEWS.length})
                </span>
                <ChevronDown
                  className="h-4 w-4 text-slate-600"
                  aria-hidden="true"
                />
              </>
            )}
          </button>

          <a
            href={BUSINESS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13203b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <span>Read More Reviews on Google</span>
            <ExternalLink className="h-4 w-4 text-sky-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
