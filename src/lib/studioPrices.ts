import { prisma } from "@/lib/prisma";
import { defaultPrices, parsePrice, priceKeys } from "@/lib/offers";

export async function getPrices() {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return defaultPrices;
  const values = { ...defaultPrices };
  try {
    const keys = priceKeys.map(key => `pricing_${key}_price`);
    const rows = await prisma.siteContent.findMany({ where: { key: { in: keys } } });
    const map = new Map(rows.map(row => [row.key, row.value]));
    for (const key of priceKeys) {
      values[key] = parsePrice(map.get(`pricing_${key}_price`), defaultPrices[key]);
    }
  } catch {
    // Keep the price list available if the database is unavailable.
    return defaultPrices;
  }
  return values;
}
