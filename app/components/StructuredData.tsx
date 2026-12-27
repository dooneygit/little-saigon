import { HOURS, SITE } from "../lib/site";

const DAY_CODE: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};

/** "9:30 AM - 7:30 PM" -> "09:30-19:30" */
function to24(range: string): string | null {
  const parts = range.split("-").map((s) => s.trim());
  if (parts.length !== 2) return null;
  const parsed = parts.map((t) => {
    const m = t.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
    if (!m) return null;
    let h = Number(m[1]) % 12;
    if (m[3].toUpperCase() === "PM") h += 12;
    return `${String(h).padStart(2, "0")}:${m[2] ?? "00"}`;
  });
  return parsed.every(Boolean) ? parsed.join("-") : null;
}

/**
 * LocalBusiness markup, built only from the salon's own details.
 * No ratings or review counts are asserted here.
 */
export default function StructuredData() {
  const openingHours = HOURS.map(({ day, time }) => {
    const span = to24(time);
    return span ? `${DAY_CODE[day]} ${span}` : null;
  }).filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    name: SITE.name,
    url: "https://littlesaigonnails.com",
    telephone: SITE.phoneDisplay,
    image: "https://littlesaigonnails.com/images/store.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "66 Mall Rd",
      addressLocality: "Hamilton",
      addressRegion: "ON",
      postalCode: "L8V 5B9",
      addressCountry: "CA",
    },
    openingHours,
    sameAs: [SITE.facebook, SITE.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
