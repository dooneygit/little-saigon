import React from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import MenuCard from "../../components/MenuCard";
import { kidsMenu } from "../../data/menu";

export const metadata = {
  title: "Kids Nail Services | Little Saigon Nails Hamilton",
  description:
    "Nail services for kids at Little Saigon Nails Hamilton. Manicures, pedicures, shellac, and combo packages with kid-friendly pricing.",
  keywords: [
    "kids nail services Hamilton", "kids manicure Hamilton", "kids pedicure Hamilton",
    "kids shellac Hamilton", "children nail care Hamilton", "kids spa Hamilton",
  ],
  openGraph: {
    title: "Kids Nail Services | Little Saigon Nails Hamilton",
    description:
      "Nail services for kids in Hamilton. Manicures, pedicures, shellac, and combos at kid-friendly prices.",
    url: "https://littlesaigonnails.com/services/kids",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon kids nail services",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kids Nail Services | Little Saigon Nails Hamilton",
    description:
      "Fun nail services for kids in Hamilton with kid-friendly pricing.",
    images: ["https://littlesaigonnails.com/og-services.jpg"],
  },
};

export default function KidsServices() {
  return (
    <PageShell>
      <PageHeader
        title="Kids services"
        intro="Kid-friendly pricing on the services they love, with the same complimentary tea, pop, water and coffee."
      />

      <div className="pb-22 dsk:pb-32">
        <MenuCard
          title="Kids menu"
          note={
            <>
              For grown-up pricing, see the{" "}
              <Link href="/services" className="underline underline-offset-4">
                full menu
              </Link>
              .
            </>
          }
          groups={kidsMenu}
        />
      </div>
    </PageShell>
  );
}
