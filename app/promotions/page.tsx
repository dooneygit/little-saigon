import React from "react";
import Image from "next/image";
import PageShell from "../components/PageShell";
import PageHeader from "../components/PageHeader";
import Button from "../components/ui/Button";
import { site } from "../lib/site";

export const metadata = {
  title: "Special Offers & Promotions | Little Saigon Nails Hamilton",
  description:
    "View our latest nail and spa promotions. Affordable beauty services, seasonal offers, and special discounts in Hamilton, ON.",
  keywords: [
    "nail salon deals", "spa promotions Hamilton", "beauty discounts",
    "manicure specials", "pedicure deals", "Hamilton nail salon promotions",
    "nail art discounts", "affordable spa Hamilton"
  ],
  openGraph: {
    title: "Promotions | Little Saigon Nails Hamilton",
    description: "Save on nails, waxing, and spa services with our current offers.",
    url: "https://littlesaigonnails.com/promotions",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-promotions.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon Nails promotions",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Promotions | Little Saigon Nails & Spa",
    description: "Check out our seasonal deals on nail and spa services in Hamilton.",
    images: ["https://littlesaigonnails.com/og-promotions.jpg"],
  },
};

const offers = [
  {
    title: "Birthday parties and wedding groups",
    detail: "10% off the whole group.",
  },
  {
    title: "Groups of three or more",
    detail: "10% off for everyone booked together.",
  },
];

export default function Promotions() {
  return (
    <PageShell>
      <PageHeader
        title="Promotions"
        intro="Coming in with friends or family? Call ahead to book an appointment and the group saves."
      />

      <section className="relative flex aspect-[4/5] w-full items-center bg-blush-muted px-3 py-12 dsk:aspect-[21/9] dsk:px-12 dsk:py-18">
        <div className="absolute inset-0 overflow-hidden">
          {/* Scaled up so the blur's soft edges fall outside the frame */}
          <Image
            src="/images/promotion-deals.avif"
            alt="Spa treatment at Little Saigon Nails & Spa"
            fill
            priority
            sizes="100vw"
            className="scale-105 object-cover blur-[4px]"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1240px] flex-col gap-14 bg-ink px-6 py-12 text-paper dsk:px-20 dsk:py-22">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 dsk:grid-cols-2">
            {offers.map((offer) => (
              <div key={offer.title}>
                <h2 className="display-3 mb-3 text-blush">{offer.title}</h2>
                <p className="text-[20px]">{offer.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={site.bookingHref} variant="invert">
              Call to book
            </Button>
            <p className="text-shade-300">
              Call in advance so we can set aside enough seats.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
