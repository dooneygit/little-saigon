import type { ReactNode } from "react";
import PriceRow from "./PriceRow";
import type { PriceGroup } from "../data/prices";

/** A dark card of priced columns, the shape the design uses for prices. */
export default function MenuCard({
  title,
  note,
  groups,
  columns = 3,
  spacing = "pt-22 dsk:pt-32",
}: {
  title: string;
  note?: ReactNode;
  groups: PriceGroup[];
  columns?: 2 | 3;
  /** Top padding classes, the gap above the card. */
  spacing?: string;
}) {
  return (
    <section className={`px-3 dsk:px-12 ${spacing}`}>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 bg-ink px-6 py-12 text-paper dsk:px-20 dsk:py-22">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="display-2">{title}</h2>
          {note ? <p className="text-shade-300">{note}</p> : null}
        </div>

        <div
          className={`grid grid-cols-1 gap-x-16 gap-y-12 ${
            columns === 2 ? "dsk:grid-cols-2" : "dsk:grid-cols-3"
          }`}
        >
          {groups.map((group) => (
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
