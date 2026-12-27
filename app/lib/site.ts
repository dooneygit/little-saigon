import type { IconType } from "react-icons";
import { PiChatCircleDots, PiGift, PiHeart, PiSparkle } from "react-icons/pi";

export const site = {
  name: "Little Saigon Nails & Spa",
  shortName: "Little Saigon",
  neighbourhood: "Hamilton",
  phone: "(905) 296-5166",
  phoneHref: "tel:+19052965166",
  street: "66 Mall Rd",
  cityLine: "Hamilton, ON L8V 5B9",
  parkingNote: "Free parking on site, beside Mall Rd.",
  url: "https://littlesaigonnails.com",
  /* Booking is taken by phone, so every "Book a visit" dials the salon. */
  bookingHref: "tel:+19052965166",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5814.864428819937!2d-79.86397698809252!3d43.22139698013084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c9a4dda8fffff%3A0x84bdb89532de0ea8!2sLittle%20Saigon%20Nails%20%26%20Spa!5e0!3m2!1sen!2sca!4v1746143680067!5m2!1sen!2sca",
  socials: {
    facebook: "https://www.facebook.com/littlesaigonnails/",
    instagram: "https://www.instagram.com/littlesaigonnails_hamilton/",
  },
} as const;

export type Hours = { day: string; open: string };

/** Indexed to Date#getDay(): 0 = Sunday. */
export const hours: Hours[] = [
  { day: "Sunday", open: "Closed" },
  { day: "Monday", open: "9:30 AM to 7:30 PM" },
  { day: "Tuesday", open: "9:30 AM to 7:30 PM" },
  { day: "Wednesday", open: "9:30 AM to 7:30 PM" },
  { day: "Thursday", open: "9:30 AM to 7:30 PM" },
  { day: "Friday", open: "9:30 AM to 7:30 PM" },
  { day: "Saturday", open: "9:30 AM to 6:00 PM" },
];

/** Monday first, the order the design lists them in. */
export const hoursInWeekOrder: Hours[] = [...hours.slice(1), hours[0]];

export const navLinks: { href: string; label: string; icon: IconType }[] = [
  { href: "/services", label: "Services", icon: PiSparkle },
  { href: "/promotions", label: "Promotions", icon: PiGift },
  { href: "/about", label: "About", icon: PiHeart },
  { href: "/contact", label: "Contact", icon: PiChatCircleDots },
];

export const pageLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/services/kids", label: "Kids" },
  { href: "/promotions", label: "Promotions" },
  { href: "/contact", label: "Contact" },
];
