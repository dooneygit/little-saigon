import Image from "next/image";
import Lotus from "../Lotus";
import Button from "../ui/Button";
import { site } from "../../lib/site";

export default function Hero() {
  return (
    <>
      <section className="flex flex-col items-center gap-7 px-5 pt-14 pb-18 text-center dsk:px-12">
        <Lotus />
        <h1 className="display-1">
          More than a nail salon, we&nbsp;care.
        </h1>
        <p className="max-w-[840px] text-[23px] dsk:text-[26px]">
          Manicures, pedicures, waxing and spa care at {site.name} on{" "}
          {site.street} in {site.neighbourhood}. Walk in, or call and talk to
          us.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href={site.bookingHref} variant="solid" className="min-h-18 px-10 text-[22px]">
            Book a visit
          </Button>
          <Button href={site.phoneHref} variant="line" className="min-h-18 px-10 text-[22px]">
            Call {site.phone}
          </Button>
        </div>
      </section>

      <div className="grid w-full grid-cols-2">
        <div className="relative aspect-[4/5] bg-shade-300 dsk:aspect-[7/6]">
          <Image
            src="/images/little-saigon-nails-station.webp"
            alt={`Manicure stations and polish wall at ${site.name}`}
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/5] bg-shade-300 dsk:aspect-[7/6]">
          <Image
            src="/images/little-saigon-spa-station.webp"
            alt={`Pedicure spa chairs at ${site.name}`}
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>
    </>
  );
}
