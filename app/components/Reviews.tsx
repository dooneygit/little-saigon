"use client";

import { useState } from "react";
import Image from "next/image";
import { REVIEWS, type Review } from "../lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="inline-flex gap-0.5 text-[0.8rem] leading-none"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} aria-hidden="true" style={{ color: s <= rating ? "#D99F10" : "#D8D3C7" }}>
          ★
        </span>
      ))}
    </span>
  );
}

function Card({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const long = review.text.length > 230;

  return (
    <figure className="flex h-full flex-col rounded-sm border border-line bg-paper-raised p-6">
      <Stars rating={review.rating} />
      <blockquote
        className={`mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft ${
          !expanded && long ? "line-clamp-6" : ""
        }`}
      >
        {review.text}
      </blockquote>
      {long && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 self-start text-[0.8125rem] text-ink underline decoration-celadon underline-offset-4 transition-colors hover:decoration-ink"
        >
          {expanded ? "Show less" : "Read full review"}
        </button>
      )}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 flex-shrink-0 select-none items-center justify-center rounded-full text-[0.7rem] font-semibold text-white"
          style={{ backgroundColor: review.avatarColor }}
        >
          {review.initials}
        </span>
        <span className="font-display text-lg font-medium text-ink">{review.name}</span>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? REVIEWS : REVIEWS.slice(0, 3);

  return (
    <div>
      <div className="flex items-center gap-2.5">
        <Image
          src="/images/google_reviews.webp"
          alt="Google"
          width={80}
          height={27}
          className="h-5 w-auto object-contain"
        />
        <span className="text-sm text-ink-soft">reviews, in our guests’ own words</span>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((review) => (
          <li key={review.id} className="animate-[riseIn_0.5s_ease-out_both]">
            <Card review={review} />
          </li>
        ))}
      </ul>

      {!showAll && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-8 inline-flex items-center justify-center rounded-full border border-ink/25 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Read all {REVIEWS.length} reviews
        </button>
      )}
    </div>
  );
}
