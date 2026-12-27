import Link from "next/link";
import PriceRow from "../PriceRow";
import { priceGroups } from "../../data/prices";

export default function Prices() {
  return (
    <section id="prices" className="px-3 pt-22 dsk:px-12 dsk:pt-32">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 bg-ink px-6 py-12 text-paper dsk:px-20 dsk:py-22">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="display-2">Services and prices</h2>
          <p className="text-shade-300">
            Removal, nail art and add-ons are priced separately.{" "}
            <Link href="/services" className="underline underline-offset-4">
              See the full menu
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-16 gap-y-12 dsk:grid-cols-3">
          {priceGroups.map((group) => (
            <div key={group.title}>
              <h3 className="display-3 mb-3 text-blush">{group.title}</h3>
              {group.items.map((item) => (
                <PriceRow key={`${item.name}-${item.price}`} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
