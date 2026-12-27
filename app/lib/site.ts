/**
 * Single source of truth for contact details, hours and booking links.
 * Every value here is the salon's real information, copied as written.
 */

export const SITE = {
  name: "Little Saigon Nails & Spa",
  address: "66 Mall Rd, Hamilton, ON L8V 5B9",
  phoneDisplay: "(905) 296-5166",
  phoneHref: "tel:+19052965166",
  facebook: "https://www.facebook.com/littlesaigonnails/",
  instagram: "https://www.instagram.com/littlesaigonnails_hamilton/",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5814.864428819937!2d-79.86397698809252!3d43.22139698013084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c9a4dda8fffff%3A0x84bdb89532de0ea8!2sLittle%20Saigon%20Nails%20%26%20Spa!5e0!3m2!1sen!2sca!4v1746143680067!5m2!1sen!2sca",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Little+Saigon+Nails+%26+Spa%2C+66+Mall+Rd%2C+Hamilton%2C+ON+L8V+5B9",
} as const;

/**
 * PLACEHOLDER — no online booking link exists in the project yet.
 * Set `url` to the real booking URL to turn every "Book" button into a
 * link to it; while it is null, those buttons call the salon instead.
 */
export const BOOKING: { url: string | null } = {
  url: null,
};

export const HOURS: { day: string; time: string }[] = [
  { day: "Monday", time: "9:30 AM - 7:30 PM" },
  { day: "Tuesday", time: "9:30 AM - 7:30 PM" },
  { day: "Wednesday", time: "9:30 AM - 7:30 PM" },
  { day: "Thursday", time: "9:30 AM - 7:30 PM" },
  { day: "Friday", time: "9:30 AM - 7:30 PM" },
  { day: "Saturday", time: "9:30 AM - 6 PM" },
  { day: "Sunday", time: "CLOSED" },
];

export const NAV: { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/services/kids", label: "Kids" },
  { href: "/promotions", label: "Promotions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
