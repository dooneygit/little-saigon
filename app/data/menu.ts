import type { PriceGroup } from "./prices";

/** The full adult menu, as listed in the salon. */
export const adultMenu: PriceGroup[] = [
  {
    title: "Regular",
    items: [
      { name: "Fingernail colour", price: "$12" },
      { name: "Toenail colour", price: "$15" },
      { name: "Manicure", price: "$26" },
      { name: "Pedicure", price: "$38" },
    ],
  },
  {
    title: "Shellac",
    items: [
      { name: "Fingernail shellac", price: "$25" },
      { name: "Toenail shellac", price: "$27" },
      { name: "Manicure shellac", price: "$38" },
      { name: "Pedicure shellac", price: "$53" },
    ],
  },
  {
    title: "Cut and wax",
    items: [
      { name: "Fingernail cut", price: "$8" },
      { name: "Toenail cut", price: "$10" },
      { name: "Paraffin wax, hands", price: "$8" },
      { name: "Paraffin wax, feet", price: "$10" },
    ],
  },
];

export const comboMenu: PriceGroup[] = [
  {
    title: "Special combo",
    items: [
      { name: "Pedicure regular + manicure regular", price: "$59" },
      { name: "Pedicure regular + manicure shellac", price: "$71" },
      { name: "Pedicure shellac + manicure regular", price: "$74" },
      { name: "Pedicure shellac + manicure shellac", price: "$86" },
    ],
  },
  {
    title: "Spa pedicures",
    items: [
      { name: "Basic pedicure", price: "$38" },
      { name: "Pedicure + sugar scrub", price: "$43" },
      {
        name: "Deluxe pedicure",
        note: "Sugar scrub and paraffin wax",
        price: "$48",
      },
      {
        name: "Pedicure + 10 minute massage",
        note: "Includes sugar scrub",
        price: "$48",
      },
      {
        name: "Pedicure + 20 minute massage",
        note: "Sugar scrub and hot stone",
        price: "$63",
      },
    ],
  },
  {
    title: "Bio Gel artificial nails",
    items: [
      { name: "Full set", note: "With tip", price: "$63" },
      { name: "Overlay", note: "No tip", price: "$58" },
      { name: "Refill", price: "$53" },
      { name: "Extra length", price: "$5–10" },
    ],
  },
];

export const extrasMenu: PriceGroup[] = [
  {
    title: "Ombré",
    items: [
      { name: "Sparkle ombré nails", price: "$5" },
      { name: "Airbrush ombré nails", price: "$10" },
      { name: "Colour ombré nails", price: "$15" },
    ],
  },
  {
    title: "French and finishes",
    items: [
      { name: "French", price: "$5" },
      { name: "Deep French", price: "$8" },
      { name: "Double French", price: "$10" },
      { name: "Chrome", price: "$10" },
      { name: "Cat eye", price: "$10" },
    ],
  },
  {
    title: "Removal",
    items: [
      {
        name: "Shellac removal",
        note: "With service: buffer, file, shape and trim",
        price: "$5",
      },
      { name: "Shellac removal only", price: "$10" },
      { name: "Acrylic or Bio Gel removal", note: "With service", price: "$10" },
      { name: "Acrylic or Bio Gel removal only", price: "$15" },
    ],
  },
];

export const waxingMenu: PriceGroup[] = [
  {
    title: "Face",
    items: [
      { name: "Upper lip", price: "$6" },
      { name: "Chin", price: "$8" },
      { name: "Sideburns", price: "$10" },
      { name: "Eyebrows", price: "$12" },
      { name: "Ears", price: "$12" },
      { name: "Eyebrow tinting", price: "$17" },
      { name: "Full face", price: "$33" },
    ],
  },
  {
    title: "Arms and legs",
    items: [
      { name: "Underarms", price: "$15" },
      { name: "Half arms", price: "$25" },
      { name: "Full arms", price: "$35" },
      { name: "Half legs", price: "$30" },
      { name: "Full legs", price: "$45" },
    ],
  },
  {
    title: "Body",
    items: [
      { name: "Bikini line", price: "$25" },
      { name: "Chest or belly", price: "$35" },
      { name: "Back", price: "$45" },
      { name: "Brazilian", price: "$45" },
    ],
  },
];

export const kidsMenu: PriceGroup[] = [
  {
    title: "Regular",
    items: [
      { name: "Fingernail colour", price: "$8" },
      { name: "Toenail colour", price: "$10" },
      { name: "Manicure", price: "$15" },
      { name: "Pedicure", price: "$23" },
    ],
  },
  {
    title: "Shellac",
    items: [
      { name: "Fingernail shellac", price: "$18" },
      { name: "Toenail shellac", price: "$20" },
      { name: "Manicure shellac", price: "$28" },
      { name: "Pedicure shellac", price: "$38" },
    ],
  },
  {
    title: "Special combo",
    items: [
      { name: "Pedicure regular + manicure regular", price: "$38" },
      { name: "Pedicure regular + manicure shellac", price: "$48" },
      { name: "Pedicure shellac + manicure regular", price: "$53" },
      { name: "Pedicure shellac + manicure shellac", price: "$63" },
    ],
  },
];
