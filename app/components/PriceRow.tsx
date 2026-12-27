import type { PriceItem } from "../data/prices";

export default function PriceRow({ item }: { item: PriceItem }) {
  return (
    <div className="flex justify-between gap-3 border-b border-line-strong py-[13px] text-[18px] font-semibold">
      <div>
        {item.name}
        {item.note ? (
          <span className="block text-[15px] font-normal text-muted-invert">
            {item.note}
          </span>
        ) : null}
      </div>
      <div>{item.price}</div>
    </div>
  );
}
