import React from "react";
import { Star, ExternalLink, CheckCircle, Quote } from "lucide-react";
import { COMPANY, GOOGLE_REVIEWS } from "@/lib/company";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                <span>Client Feedback</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
                What Our Clients Say
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 mt-3">
                Verified client reviews from Google highlighting service
                delivery, responsiveness, and workmanship.
              </p>
            </div>

            <a
              href={COMPANY.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white font-heading font-bold text-xs uppercase tracking-wider px-5 py-3.5 transition-colors shrink-0"
            >
              <span>Read Our Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <Reveal key={review.reviewer} delayMs={idx * 80}>
              <article className="h-full bg-concrete/60 border border-slate-200 p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className={`w-4 h-4 ${
                            starIndex < review.rating
                              ? "fill-gold text-gold"
                              : "fill-slate-200 text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Google Review
                    </span>
                  </div>

                  {review.quote && (
                    <div className="relative mb-5">
                      <Quote className="w-5 h-5 text-gold/60 mb-2" />
                      <p className="text-sm sm:text-[15px] text-charcoal leading-relaxed italic">
                        {review.quote}
                      </p>
                    </div>
                  )}

                  {review.positiveFeedback && (
                    <div className="mb-5">
                      <p className="text-xs font-heading font-bold uppercase tracking-wider text-navy/80 mb-3">
                        Positive feedback recorded for:
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {review.positiveFeedback.map((attribute) => (
                          <li
                            key={attribute}
                            className="inline-flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 text-xs font-medium text-charcoal"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-gold" />
                            <span>{attribute}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {review.servicesMentioned && (
                    <div className="mb-5 pt-3 border-t border-slate-200/80">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                        Services mentioned
                      </p>
                      <p className="text-xs font-semibold text-navy">
                        {review.servicesMentioned.join(", ")}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-heading font-bold text-base text-navy">
                      {review.reviewer}
                    </div>
                    <div className="text-xs text-slate-500">
                      {review.rating} / 5 Rating
                    </div>
                  </div>
                  <div className="w-9 h-9 bg-navy text-gold font-heading font-bold text-sm flex items-center justify-center">
                    {review.reviewer.charAt(0)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
