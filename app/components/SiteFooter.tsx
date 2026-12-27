import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { HOURS, NAV, SITE } from "../lib/site";
import BookButton from "./ui/BookButton";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt=""
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl font-medium text-ink">
                {SITE.name}
              </span>
            </div>
            <div className="mt-5 flex items-center gap-5">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft transition-colors hover:text-ink"
                aria-label={`${SITE.name} on Facebook`}
              >
                <FaFacebook size={19} />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-soft transition-colors hover:text-ink"
                aria-label={`${SITE.name} on Instagram`}
              >
                <FaInstagram size={19} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="eyebrow">Visit</h2>
            <address className="mt-4 space-y-1.5 text-sm not-italic leading-relaxed text-ink-soft">
              <p>{SITE.address}</p>
              <p>
                <a
                  href={SITE.phoneHref}
                  className="transition-colors hover:text-ink"
                >
                  {SITE.phoneDisplay}
                </a>
              </p>
            </address>
            <a
              href={SITE.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-ink underline decoration-celadon underline-offset-4 transition-colors hover:decoration-ink"
            >
              Get directions
            </a>
          </div>

          <div>
            <h2 className="eyebrow">Hours</h2>
            <dl className="mt-4 space-y-1.5 text-sm text-ink-soft">
              {HOURS.map(({ day, time }) => (
                <div key={day} className="flex justify-between gap-4">
                  <dt>{day}</dt>
                  <dd className="tabular-nums">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="eyebrow">Pages</h2>
            <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <BookButton size="sm" className="mt-5" variant="outline">
              Book an appointment
            </BookButton>
          </div>
        </div>

        <p className="mt-14 border-t border-line pt-6 text-xs text-ink-faint">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
