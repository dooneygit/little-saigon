export type PriceItem = { name: string; note?: string; price: string };
export type PriceGroup = { title: string; items: PriceItem[] };

/** The headline prices. The full menu lives on /services. */
export const priceGroups: PriceGroup[] = [
  {
    title: "Manicure",
    items: [
      { name: "Manicure", note: "Regular", price: "$26" },
      { name: "Manicure", note: "Shellac", price: "$38" },
      { name: "Fingernail colour", note: "Regular", price: "$12" },
      { name: "Bio Gel full set", note: "With tip", price: "$63" },
    ],
  },
  {
    title: "Pedicure",
    items: [
      { name: "Pedicure", note: "Regular", price: "$38" },
      { name: "Pedicure", note: "Shellac", price: "$53" },
      { name: "Pedicure + sugar scrub", price: "$43" },
      { name: "Deluxe pedicure", note: "Sugar scrub and paraffin wax", price: "$48" },
    ],
  },
  {
    title: "Spa",
    items: [
      { name: "Pedicure + 10 min massage", note: "Includes sugar scrub", price: "$48" },
      { name: "Pedicure + 20 min massage", note: "Sugar scrub and hot stone", price: "$63" },
      { name: "Paraffin wax", note: "Hands $8, feet $10", price: "$8" },
      { name: "Eyebrow wax", price: "$12" },
    ],
  },
];
