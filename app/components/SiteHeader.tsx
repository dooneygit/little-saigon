import Link from "next/link";
import Button from "./ui/Button";
import { navLinks, site } from "../lib/site";

export default function SiteHeader() {
  return (
    <header
      className="
        z-[6] flex flex-wrap items-center justify-between gap-x-3 gap-y-0
        bg-ink px-5 py-2.5 text-paper
        dsk:sticky dsk:top-0 dsk:grid dsk:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
        dsk:gap-8 dsk:px-12 dsk:py-3.5
      "
    >
      <nav
        aria-label="Main"
        className="
          order-3 flex w-full justify-between gap-2 text-[17px]
          dsk:order-none dsk:w-auto dsk:justify-start dsk:gap-8
        "
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="navl">
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/"
        className="navl whitespace-nowrap font-display text-[17px] leading-none dsk:text-[28px]"
      >
        {site.name}
      </Link>

      <div className="flex shrink-0 items-center justify-end gap-7">
        <a href={site.phoneHref} className="navl font-bold whitespace-nowrap">
          {site.phone}
        </a>
        <Button
          href={site.bookingHref}
          variant="invert"
          className="hidden min-h-12 dsk:inline-flex"
        >
          Book a visit
        </Button>
      </div>
    </header>
  );
}
