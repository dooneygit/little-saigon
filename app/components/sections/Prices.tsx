import Link from "next/link";
import MenuCard from "../MenuCard";
import { priceGroups } from "../../data/prices";

export default function Prices() {
  return (
    <div id="prices" className="[zoom:1.125]">
      <MenuCard
        title="Services and prices"
        note={
          <>
            Removal, nail art and add-ons are priced separately.{" "}
            <Link href="/services" className="underline underline-offset-4">
              See the full menu
            </Link>
            .
          </>
        }
        groups={priceGroups}
      />
    </div>
  );
}
