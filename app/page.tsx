import PageShell from "./components/PageShell";
import Hero from "./components/sections/Hero";
import FactsBand from "./components/sections/FactsBand";
import Prices from "./components/sections/Prices";
import Gallery from "./components/sections/Gallery";
import OurCare from "./components/sections/OurCare";
import Reviews from "./components/sections/Reviews";
import Visit from "./components/sections/Visit";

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
    "nail salon near me"
  ],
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
    description: "Feel confident and relaxed at Hamilton’s go-to nail salon for every occasion.",
    images: ["https://littlesaigonnails.com/og-home.jpg"],
  },
};

export default function Home() {
  return (
    <PageShell>
      <div className="[zoom:0.8]">
        <Hero />
        <FactsBand />
        <Prices />
        <Gallery />
        <OurCare />
        <Reviews />
        <Visit />
      </div>
    </PageShell>
  );
}
