"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { HEALTH_ARTICLES } from "@/data/demoStore";
import type { HealthArticle } from "@/types/pharmacy";

export function HealthEditorialSection() {
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(null);
  const [lead, ...secondary] = HEALTH_ARTICLES;

  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeArticle]);

  return (
    <section className="border-b border-hairline bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Health &amp; medicine guidance
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
              General consumer awareness articles—informational only and never a
              substitute for individualized medical advice.
            </p>
          </div>
        </div>

        {/* Asymmetric Magazine Split: 1 Lead Feature + 2 Secondary Rows */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Lead Article */}
          <article className="lg:col-span-7 group">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src={lead.image}
                alt={lead.title}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs text-muted">
              <span className="font-semibold text-forest">{lead.topic}</span>
              <span>·</span>
              <span>{lead.readTime}</span>
            </div>
            <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-charcoal leading-snug">
              {lead.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
              {lead.summary}
            </p>
            <button
              type="button"
              onClick={() => setActiveArticle(lead)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline cursor-pointer"
            >
              <span>Read note</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Secondary Stacked Articles */}
          <div className="lg:col-span-5 divide-y divide-hairline border-t border-b border-hairline">
            {secondary.map((art) => (
              <article key={art.id} className="py-6 first:pt-5 last:pb-5">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="font-semibold text-forest">{art.topic}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-charcoal leading-snug">
                  {art.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {art.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(art)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline cursor-pointer"
                >
                  <span>Read note</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Dialog */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="animate-modal-in w-full max-w-lg rounded-xl bg-ivory border border-hairline p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-forest">
                  {activeArticle.topic} · {activeArticle.readTime}
                </p>
                <h3
                  id="article-modal-title"
                  className="mt-1.5 text-xl font-semibold text-charcoal"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="rounded-full p-1.5 text-charcoal hover:bg-stone cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-charcoal leading-relaxed">
              {activeArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <p className="mt-5 border-t border-hairline pt-4 text-xs text-muted">
              General informational note only. Not medical advice or a doctor
              endorsement.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
