import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageShell from "../components/PageShell";
import PageHeader from "../components/PageHeader";
import MenuCard from "../components/MenuCard";
import {
  adultMenu,
  comboMenu,
  extrasMenu,
  waxingMenu,
} from "../data/menu";

export const metadata = {
  title: "Nail & Spa Services | Little Saigon Nails Hamilton",
  description:
    "Explore our full range of nail and spa services: manicures, pedicures, nail art, Bio Gel, waxing, and more. Serving women, men, and kids in Hamilton.",
  keywords: [
    "nail services Hamilton", "manicure pedicure Hamilton", "shellac manicure",
    "bio gel nails Hamilton", "waxing Hamilton", "nail art Hamilton",
    "chrome nails", "kids nail care", "spa pedicure Hamilton"
  ],
  openGraph: {
    title: "Nail & Spa Services | Little Saigon Nails Hamilton",
    description:
      "Professional nail services in Hamilton for every occasion. Nails, waxing, and more from trained experts.",
    url: "https://littlesaigonnails.com/services",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon nail services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spa Services | Little Saigon Nails Hamilton",
    description:
      "From shellac to deluxe pedicures, we have got your beauty needs covered.",
    images: ["https://littlesaigonnails.com/og-services.jpg"],
  },
};

const drinks = [
  { src: "/images/coffee.avif", alt: "A hot cup of coffee" },
  { src: "/images/tea.avif", alt: "A warm cup of tea" },
  { src: "/images/soda.avif", alt: "A cold glass of soda pop" },
];

export default function Services() {
  return (
    <PageShell>
      <PageHeader
        title="Services and prices"
        intro="Everything we offer, for women, men and kids. Prices are for a single service unless the line says otherwise."
      />

      <section
        aria-label="Complimentary drinks"
        className="bg-wine px-5 text-paper dsk:px-0"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 py-[30px] text-center">
          <p>
            Complimentary tea, pop, water and coffee while you are in the chair.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {drinks.map((drink) => (
              <div
                key={drink.src}
                className="relative aspect-square w-[88px] overflow-hidden"
              >
                <Image
                  src={drink.src}
                  alt={drink.alt}
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-[16px]">
            Looking for kids&rsquo; pricing?{" "}
            <Link href="/services/kids" className="underline underline-offset-4">
              See the kids menu
            </Link>
            .
          </p>
        </div>
      </section>

      <MenuCard title="Nails" groups={adultMenu} />
      <MenuCard title="Combos and spa" groups={comboMenu} />
      <MenuCard
        title="Designs and removal"
        note="Add-ons are priced on top of the service they go with."
        groups={extrasMenu}
      />
      <div className="pb-22 dsk:pb-32">
        <MenuCard title="Waxing" groups={waxingMenu} />
      </div>
    </PageShell>
  );
}
