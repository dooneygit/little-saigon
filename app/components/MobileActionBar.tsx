import Button from "./ui/Button";
import { site } from "../lib/site";

/** Sticky Call / Book pair shown only on the narrow layout. */
export default function MobileActionBar() {
  return (
    <div className="sticky bottom-0 z-[5] grid grid-cols-2 gap-2.5 border-t border-line-soft bg-paper px-5 py-3 dsk:hidden">
      <Button href={site.phoneHref} variant="line">
        Call
      </Button>
      <Button href={site.bookingHref} variant="solid">
        Book a visit
      </Button>
    </div>
  );
}
