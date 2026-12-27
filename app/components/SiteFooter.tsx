import Link from "next/link";
import { pageLinks, site } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="flex flex-col gap-4 px-5 py-7 text-[16px] text-muted dsk:px-12">
      <nav
        aria-label="More pages"
        className="flex flex-wrap gap-x-8 gap-y-1 dsk:gap-x-10"
      >
        {pageLinks.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline">
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap justify-between gap-x-8 gap-y-2">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="flex gap-x-6">
          <a
            href={site.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Facebook
          </a>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram
          </a>
        </span>
        <span>Walk-ins welcome — call ahead for groups.</span>
      </div>
    </footer>
  );
}
