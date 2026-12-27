import { PiFacebookLogo } from "react-icons/pi";
import Button from "../ui/Button";
import { hoursInWeekOrder, site } from "../../lib/site";

export default function Visit() {
  return (
    <section
      id="visit"
      className="grid grid-cols-1 bg-ink text-paper dsk:grid-cols-2"
    >
      <div className="min-h-[360px] bg-shade-300">
        <iframe
          src={site.mapEmbed}
          title={`Map to ${site.name}`}
          className="h-full min-h-[360px] w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="flex flex-col items-stretch gap-8 px-5 py-20 pb-22 dsk:px-20">
        <h2 className="display-2">Come by</h2>

        <address className="text-[20px] not-italic">
          {site.street}
          <br />
          {site.cityLine}
          <br />
          {site.parkingNote}
        </address>

        <div>
          <h3 className="mb-1.5 text-[18px] font-bold">Hours</h3>
          {hoursInWeekOrder.map((entry) => (
            <div
              key={entry.day}
              className="flex justify-between gap-4 border-b border-line-mid py-[9px]"
            >
              <span>{entry.day}</span>
              <span>{entry.open}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={site.bookingHref} variant="invert">
            Book a visit
          </Button>
          <div>
            <a href={site.phoneHref} className="navl font-bold">
              {site.phone}
            </a>
            <br />
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="navl"
            >
              <PiFacebookLogo aria-hidden="true" className="mr-1.5" />
              Message us on Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
