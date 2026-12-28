// The studio domain can be selected once it points to this deployment.
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lemon-developing.vercel.app").origin;
export const studio = {
  name: "CoreSites Studio", owner: "Leon Schächtel", email: "info@coresites-studio.de",
  phone: "+49 176 84066170", tel: "tel:+4917684066170", whatsapp: "https://wa.me/4917684066170",
  street: "Am Mühlenteich 5", city: "Zeven", postcode: "27404",
};
export const taxNotice = "Als Kleinunternehmer berechnen wir gemäß § 19 UStG keine Umsatzsteuer.";
export const navigation = [
  ["Projekte", "portfolio"], ["Leistungen", "services"], ["Über uns", "ueber-uns"],
  ["Ablauf", "ablauf"], ["Preise", "pakete"], ["Finn", "finn"], ["FAQ", "faq"],
] as const;
export const subjects = {
  open: "Individuelle Anfrage", web: "Website", bot: "KI-Chatbot",
  software: "Softwareidee", automation: "Automatisierung", care: "Betreuung & Hosting",
} as const;
export type Subject = keyof typeof subjects;
