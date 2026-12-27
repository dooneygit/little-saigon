import { BOOKING, SITE } from "../lib/site";

/**
 * Fixed bar at the bottom of small screens so calling or getting directions
 * is never more than one tap away. Hidden from large screens, where the
 * header's own booking button stays in view.
 */
export default function CallBar() {
  const online = Boolean(BOOKING.url);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 backdrop-blur-md sm:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={BOOKING.url ?? SITE.phoneHref}
          {...(online ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex-[1.4] rounded-full bg-ink px-4 py-3 text-center text-sm font-medium text-paper"
        >
          {online ? "Book online" : "Call to book"}
        </a>
        <a
          href={SITE.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full border border-ink/20 px-4 py-3 text-center text-sm font-medium text-ink"
        >
          Directions
        </a>
      </div>
    </div>
  );
}
