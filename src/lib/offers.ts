export const packages = ["Starter", "Pro", "Premium"] as const;
export type Choice = typeof packages[number] | "";
export type Extras = { chatbot: boolean; care: boolean };
export const emptyExtras: Extras = { chatbot: false, care: false };

export const defaultPrices = {
  starter: 499, pro: 999, premium: 1999, chatbot: 299, care: 49,
};
export type Prices = typeof defaultPrices;
export const priceKeys = Object.keys(defaultPrices) as (keyof Prices)[];

const formats = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
export const euro = (amount: number) => formats.format(amount) + " €";

// Admin values are German amounts, e.g. "1.999", "1999" or "1.999,50".
export function parsePrice(raw: string | undefined, fallback: number) {
  const clean = raw?.replace(/[\s€]/g, "");
  if (!clean || !/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(clean)) return fallback;
  const amount = Number(clean.replaceAll(".", "").replace(",", "."));
  return Number.isFinite(amount) && amount > 0 && amount <= 9999999 ? amount : fallback;
}

export function priceEstimate(prices: Prices, choice: Choice, extras: Extras) {
  const plans = { Starter: prices.starter, Pro: prices.pro, Premium: prices.premium };
  const website = choice ? plans[choice] : 0;
  const setup = extras.chatbot ? prices.chatbot : 0;
  return {
    once: (Math.round(website * 100) + Math.round(setup * 100)) / 100,
    monthly: extras.care ? prices.care : 0,
  };
}

export function chosenServices(choice: Choice, extras: Extras) {
  return [
    choice && "Paket " + choice,
    extras.chatbot && "KI-Chatbot (einmalige Einrichtung)",
    extras.care && "Monatliche Betreuung",
  ].filter(Boolean).join(" · ");
}

export function inquiryMessage(choice: Choice, extras: Extras, note: string) {
  return [chosenServices(choice, extras), note.trim()].filter(Boolean).join("\n\n");
}
