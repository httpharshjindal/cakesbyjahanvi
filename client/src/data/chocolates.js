export const CURRENCY = {
  locale: "en-IN",
  code: "INR",
};

const inrFormatter = new Intl.NumberFormat(CURRENCY.locale, {
  style: "currency",
  currency: CURRENCY.code,
  minimumFractionDigits: 2,
});

export function formatMoney(paise) {
  return inrFormatter.format((Number(paise) || 0) / 100);
}

export const BOX_CAPACITY = 6;
export const BOX_SIZES = [6, 8, 10, 12, 15, 20];

export const chocolates = [
  {
    id: "dark-velvet",
    name: "Dark Velvet",
    flavour: "Dark Chocolate",
    priceCents: 12000,
    image: "/images/chocolates/dark-velvet.png",
    description: "72% single-origin dark chocolate rolled in crisp cocoa nibs — deep, bold and velvety smooth.",
    backgroundColor: "#4B2825",
  },
  {
    id: "pistachio-pearl",
    name: "Pistachio Pearl",
    flavour: "Pistachio",
    priceCents: 15000,
    image: "/images/chocolates/pistachio-pearl.png",
    description: "Roasted Iranian pistachios folded into a creamy white ganache, finished with a crunchy nut coat.",
    backgroundColor: "#A4AE78",
  },
  {
    id: "strawberry-blush",
    name: "Strawberry Blush",
    flavour: "Strawberry",
    priceCents: 13000,
    image: "/images/chocolates/strawberry-blush.png",
    description: "Sun-ripened strawberry compote inside a silky pink shell, dusted with delicate berry shards.",
    backgroundColor: "#E6A4B6",
  },
  {
    id: "hazelnut-crunch",
    name: "Hazelnut Crunch",
    flavour: "Hazelnut",
    priceCents: 14000,
    image: "/images/chocolates/hazelnut-crunch.png",
    description: "Milk chocolate filled with praline and toasted hazelnut brittle for a rich, buttery crunch.",
    backgroundColor: "#A5734C",
  },
  {
    id: "coconut-snow",
    name: "Coconut Snow",
    flavour: "Coconut",
    priceCents: 11000,
    image: "/images/chocolates/coconut-snow.png",
    description: "Creamy white chocolate with coconut ganache, hand-rolled in snowy flakes of toasted coconut.",
    backgroundColor: "#EFE6D8",
  },
  {
    id: "caramel-gold",
    name: "Caramel Gold",
    flavour: "Salted Caramel",
    priceCents: 13500,
    image: "/images/chocolates/caramel-gold.png",
    description: "Slow-cooked salted caramel wrapped in milk chocolate and topped with golden caramel sprinkles.",
    backgroundColor: "#D9AE6C",
  },
  {
    id: "cocoa-shard",
    name: "Cocoa Shard",
    flavour: "Dark Chocolate",
    priceCents: 14500,
    image: "/images/chocolates/cocoa-shard.png",
    description: "Intense dark ganache encased in a glossy shell and crowned with shaved dark chocolate curls.",
    backgroundColor: "#6B4A3A",
  },
  {
    id: "raspberry-kiss",
    name: "Raspberry Kiss",
    flavour: "Raspberry",
    priceCents: 16000,
    image: "/images/chocolates/raspberry-kiss.png",
    description: "Tart raspberry purée in a white ganache, wrapped in a ruffled ruby-pink chocolate shell.",
    backgroundColor: "#B85D72",
  },
];

export const chocolatesById = new Map(chocolates.map((chocolate) => [chocolate.id, chocolate]));
