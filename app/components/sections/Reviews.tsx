import { featuredReviews } from "../../data/reviews";

export default function Reviews() {
  return (
    <div className="mt-22 bg-shade-100 dsk:mt-32">
      <section
        id="reviews"
        className="mx-auto flex max-w-[920px] flex-col gap-12 px-6 py-22 text-center dsk:py-32"
      >
        <h2 className="display-2">Reviews</h2>

        {featuredReviews.map((review, i) => (
          <figure
            key={review.id}
            className={i > 0 ? "border-t border-line-soft pt-12" : undefined}
          >
            <blockquote className="text-[24px] leading-[1.5]">
              {review.text}
            </blockquote>
            <figcaption className="mt-3 text-[17px] text-muted">
              {review.name}, Google
            </figcaption>
          </figure>
        ))}
      </section>
    </div>
  );
}
