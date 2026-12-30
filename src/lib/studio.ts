export const siteUrl = "https://www.coresites-studio.de";
export const studio = {
  name: "CoreSites Studio", owner: "Leon Schächtel", email: "info@coresites-studio.de",
  phone: "+49 176 84066170", tel: "tel:+4917684066170", whatsapp: "https://wa.me/4917684066170",
  street: "Am Mühlenteich 5", city: "Zeven", postcode: "27404",
};
export const taxNotice = "Für diese Leistungen gilt die Steuerbefreiung für Kleinunternehmer gemäß § 19 UStG.";
export const navigation = [
  ["Projekte", "portfolio"], ["Leistungen", "services"], ["Über das Studio", "ueber-uns"],
  ["Ablauf", "ablauf"], ["Preise", "pakete"], ["Finn", "finn"], ["FAQ", "faq"],
] as const;
export const subjects = {
  open: "Individuelle Anfrage", web: "Website", bot: "Digitaler Assistent Finn",
  software: "Softwareidee", automation: "Automatisierung", care: "Betreuung & Hosting",
} as const;
export type Subject = keyof typeof subjects;
