import React from "react";
import PageShell from "../components/PageShell";
import PageHeader from "../components/PageHeader";
import Visit from "../components/sections/Visit";
import { site } from "../lib/site";

export const metadata = {
  title: "Contact Us | Little Saigon Nails Hamilton",
  description:
    "Get in touch with Little Saigon Nails & Spa in Hamilton. Visit our nail salon, book appointments, or ask questions — we’re here to help.",
  keywords: [
    "nail salon contact", "book nail appointment", "Hamilton nail salon location",
    "spa contact info", "Little Saigon Nails hours", "how to reach nail spa",
    "walk-in nail salon Hamilton"
  ],
  openGraph: {
    title: "Contact Us | Little Saigon Nails Hamilton",
    description: "Find our Hamilton location, hours, phone number, and directions.",
    url: "https://littlesaigonnails.com/contact",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon Nails storefront contact",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Little Saigon Nails & Spa",
    description: "Reach out or visit our welcoming Hamilton salon today.",
    images: ["https://littlesaigonnails.com/og-contact.jpg"],
  },
};

export default function Contact() {
  return (
    <PageShell>
      <PageHeader
        title="Contact us"
        intro={`Call ${site.phone}, message us on Facebook or Instagram, or walk in at ${site.street}. Groups of three or more are best booked a few days ahead.`}
      />
      <Visit />
    </PageShell>
  );
}
