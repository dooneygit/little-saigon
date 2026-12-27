import Image from "next/image";
import Link from "next/link";
import Button from "./ui/Button";
import { navLinks, site } from "../lib/site";

export default function SiteHeader() {
  return (
    <header
      className="
        z-[6] flex flex-wrap items-center justify-between gap-x-3 gap-y-0
        bg-ink px-5 py-4 text-paper
        dsk:sticky dsk:top-0 dsk:flex-nowrap min-[1400px]:grid min-[1400px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
        dsk:gap-5 dsk:px-5 dsk:py-7 lg:px-12 min-[1400px]:gap-8
      "
    >
      <Link
        href="/"
        className="navl gap-1 font-script text-[17px] leading-none min-[375px]:text-[19px] dsk:gap-3 min-[900px]:text-[24px] min-[1200px]:text-[30px] min-[1400px]:text-[36px] min-[1600px]:whitespace-nowrap"
      >
        <Image
          src="/images/logo.png"
          alt=""
          width={96}
          height={96}
          className="size-16 outline outline-1 outline-paper dsk:size-24"
        />
        <span className="max-w-[6em] min-[1600px]:max-w-none">{site.name}</span>
      </Link>

      <nav
        aria-label="Main"
        className="
          order-3 flex w-full justify-between gap-2 pt-2 text-[17px]
          dsk:order-none dsk:w-auto dsk:gap-4 dsk:pt-0 min-[1024px]:gap-5 min-[1400px]:gap-8
        "
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="navl flex-col gap-0.5 min-[1400px]:flex-row min-[1400px]:gap-1.5">
            <link.icon aria-hidden="true" className="size-5 shrink-0 text-blush" />
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex shrink-0 items-center justify-end gap-7">
        <a href={site.phoneHref} className="navl font-bold whitespace-nowrap">
          {site.phone}
        </a>
        <Button
          href={site.bookingHref}
          variant="invert"
          className="hidden min-h-12 lg:inline-flex"
        >
          Book a visit
        </Button>
      </div>
    </header>
  );
}
