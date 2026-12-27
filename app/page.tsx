import Image from "next/image";
import Link from "next/link";
import Reviews from "./components/Reviews";
import BookButton from "./components/ui/BookButton";
import Divider from "./components/ui/Divider";
import LotusMark from "./components/ui/LotusMark";
import { HOURS, SITE } from "./lib/site";

export const metadata = {
  title: "Little Saigon Nails & Spa | Hamilton's Best Nail Salon",
  description:
    "Discover clean, professional nail care in Hamilton at Little Saigon Nails & Spa. Manicures, pedicures, waxing, and artistic nail design in a friendly and clean family-owned spa and salon.",
  keywords: [
    "Hamilton nail salon",
    "best manicure Hamilton",
    "pedicure spa Hamilton",
    "nail art Hamilton",
    "waxing salon Hamilton",
    "bio gel nails",
    "shellac manicure",
    "family-friendly spa Hamilton",
    "nail salon near me",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Little Saigon Nails & Spa | Hamilton Nail Spa",
    description:
      "Experience premium manicures, pedicures, waxing, and nail enhancements in Hamilton's trusted family-run spa.",
    url: "https://littlesaigonnails.com",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon Nails & Spa storefront",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Saigon Nails & Spa | Hamilton Nail Experts",
    description:
      "Feel confident and relaxed at Hamilton’s go-to nail salon for every occasion.",
    images: ["https://littlesaigonnails.com/og-home.jpg"],
  },
};

/* Prices and service names below are copied from the services page as written. */
const FEATURED = [
  {
    group: "Regular",
    items: [
      ["MANICURE", "$26"],
      ["PEDICURE", "$38"],
    ],
  },
  {
    group: "Shellac",
    items: [
      ["MANICURE SHELLAC", "$38"],
      ["PEDICURE SHELLAC", "$53"],
    ],
  },
  {
    group: "Pedicure upgrades",
    items: [
      ["PEDICURE + SUGAR SCRUB", "$43"],
      ["DELUXE PEDICURE", "$48"],
    ],
  },
  {
    group: "Bio Gel artificial nails",
    items: [
      ["FULL SET (WITH TIP)", "$63"],
      ["REFILL", "$53"],
    ],
  },
];

const GALLERY = [
  { src: "/images/french-tips.jpg", alt: "French tip nails by Little Saigon Nails & Spa" },
  { src: "/images/nails-flowers.avif", alt: "Finished nails styled with flowers" },
  { src: "/images/nail-polish.jpg", alt: "Nail polish colours available in the salon" },
  { src: "/images/store.jpg", alt: "Little Saigon Nails & Spa storefront on Mall Rd" },
];

export default function Home() {
  return (
    <div className="animate-[fadeIn_0.6s_ease-out_both]">
      {/* ---------------------------------------------------------- Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="eyebrow">{SITE.address}</p>
            <h1 className="display-xl mt-5 text-[2.75rem] text-ink sm:text-6xl lg:text-[4.25rem]">
              More than a Nail Salon, we{" "}
              <span className="italic text-celadon-deep">Care.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
              Little Saigon Nails &amp; Spa is family-owned and dedicated to a clean,
              relaxing, and joyful experience. We prioritize hygiene, comfort, and style
              to help you leave refreshed and confident.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <BookButton size="lg" className="w-full sm:w-auto" />
              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center rounded-full border border-ink/25 px-7 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-ink hover:text-paper sm:w-auto"
              >
                Services &amp; prices
              </Link>
            </div>
            <p className="mt-5 text-sm text-ink-faint">
              <a
                href="#visit"
                className="underline decoration-celadon underline-offset-4 transition-colors hover:text-ink-soft"
              >
                Hours and location
              </a>
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[5/4]">
            <Image
              src="/images/nail-salon-interior.jpeg"
              alt="Inside Little Saigon Nails & Spa in Hamilton"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Assurances */}
      <section className="mx-auto mt-16 max-w-6xl px-5 lg:mt-24 lg:px-8">
        <Divider />
        <ul className="grid gap-8 py-10 sm:grid-cols-3 sm:gap-12">
          {[
            "Family-owned and operated",
            "Sterilized, single-use tools",
            "Complimentary tea, pop, water, coffee",
          ].map((line) => (
            <li key={line} className="flex items-start gap-3">
              <LotusMark className="mt-1.5 h-3 w-auto flex-shrink-0 text-celadon" />
              <span className="font-display text-xl font-medium leading-snug text-ink sm:max-w-[20ch]">
                {line}
              </span>
            </li>
          ))}
        </ul>
        <Divider />
      </section>

      {/* -------------------------------------------------------- Services */}
      <section className="mx-auto mt-16 max-w-6xl px-5 lg:mt-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
              <h2 className="display-xl text-[2rem] text-ink sm:text-[2.5rem]">
              Services and prices
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm text-ink underline decoration-celadon underline-offset-4 transition-colors hover:decoration-ink"
          >
            View every service and price
          </Link>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {FEATURED.map((block) => (
            <div key={block.group}>
              <h3 className="eyebrow">{block.group}</h3>
              <dl className="mt-4 divide-y divide-line border-t border-line">
                {block.items.map(([name, price]) => (
                  <div key={name} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-sm tracking-wide text-ink-soft">{name}</dt>
                    <dd className="font-display text-xl font-medium lining-nums tabular-nums text-ink">
                      {price}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <Link
            href="/services/kids"
            className="text-ink underline decoration-celadon underline-offset-4 transition-colors hover:decoration-ink"
          >
            Kids menu
          </Link>
          <Link
            href="/promotions"
            className="text-ink underline decoration-celadon underline-offset-4 transition-colors hover:decoration-ink"
          >
            Current promotions
          </Link>
        </div>
      </section>

      {/* --------------------------------------------------------- Gallery */}
      <section className="mx-auto mt-20 max-w-6xl px-5 lg:mt-28 lg:px-8">
        <h2 className="display-xl text-[2rem] text-ink sm:text-[2.5rem]">Gallery</h2>
        <ul className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
          {GALLERY.map((photo) => (
            <li
              key={photo.src}
              className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper-deep"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-faint">
          More of our work on{" "}
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft underline decoration-celadon underline-offset-4"
          >
            Instagram
          </a>
          .
        </p>
      </section>

      {/* --------------------------------------------------------- Reviews */}
      <section className="mx-auto mt-20 max-w-6xl px-5 lg:mt-28 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="display-xl text-[2rem] text-ink sm:text-[2.5rem]">Reviews</h2>
          <Image
            src="/images/google_reviews.webp"
            alt="Google"
            width={1280}
            height={433}
            className="h-5 w-auto object-contain"
          />
        </div>
        <div className="mt-8">
          <Reviews />
        </div>
      </section>

      {/* ----------------------------------------------------------- Visit */}
      <section id="visit" className="mx-auto mt-20 max-w-6xl px-5 lg:mt-28 lg:px-8">
        <h2 className="display-xl text-[2rem] text-ink sm:text-[2.5rem]">
          Hours and location
        </h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <dl className="divide-y divide-line border-y border-line text-[0.9375rem]">
              {HOURS.map(({ day, time }) => (
                <div key={day} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-ink-soft">{day}</dt>
                  <dd
                    className={`lining-nums tabular-nums ${
                      time === "CLOSED" ? "text-ink-faint" : "text-ink"
                    }`}
                  >
                    {time}
                  </dd>
                </div>
              ))}
            </dl>

            <address className="mt-8 space-y-1 text-[0.9375rem] not-italic leading-relaxed text-ink-soft">
              <p>{SITE.address}</p>
              <p>
                <a href={SITE.phoneHref} className="text-ink transition-colors hover:text-celadon-deep">
                  {SITE.phoneDisplay}
                </a>
              </p>
            </address>

            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton size="md" />
              <a
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-ink/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Get directions
              </a>
            </div>
          </div>

          <div className="h-[320px] overflow-hidden rounded-sm border border-line lg:h-full lg:min-h-[420px]">
            <iframe
              title="Map showing Little Saigon Nails & Spa, 66 Mall Rd, Hamilton"
              src={SITE.mapsEmbed}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
