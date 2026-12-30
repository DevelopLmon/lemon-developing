import PortraitEditor from "@/components/admin/PortraitEditor";
import { publishedPortrait, portraitKey } from "@/lib/studioPortrait";
import { defaultPrices } from "@/lib/offers";
import { studio } from "@/lib/studio";
import { prisma } from "@/lib/prisma";
import ContentEditor from "@/components/admin/ContentEditor";

const DEFAULT_CONTENT = [
  { key: "hero_title", label: "Hero: Haupttitel", section: "Hero", value: "Digitale Lösungen\nfür lokale Unternehmen" },
  { key: "hero_subtitle", label: "Hero: Untertitel", section: "Hero", value: "Ich entwickle Websites und digitale Assistenten, damit Kunden dein Angebot finden und direkt anfragen können. Für individuelle Webanwendungen prüfe ich zuerst, was sich in deinem Betrieb umsetzen lässt." },
  { key: "services_title", label: "Services: Titel", section: "Services", value: "Was würde dir im Alltag helfen?" },
  { key: "pricing_starter_price", label: "Paket Starter: Preis", section: "Preise", value: String(defaultPrices.starter).replace(".", ",") },
  { key: "pricing_pro_price", label: "Paket Pro: Preis", section: "Preise", value: String(defaultPrices.pro).replace(".", ",") },
  { key: "pricing_premium_price", label: "Paket Premium: Preis", section: "Preise", value: String(defaultPrices.premium).replace(".", ",") },
  { key: "pricing_chatbot_price", label: "Finn · Einrichtung in Euro", section: "Preise", value: String(defaultPrices.chatbot).replace(".", ",") },
  { key: "pricing_care_price", label: "Betreuung · Monatspreis in Euro", section: "Preise", value: String(defaultPrices.care).replace(".", ",") },
  { key: "contact_phone", label: "Kontakt: Telefon", section: "Kontakt", value: studio.phone },
  { key: "contact_email", label: "Kontakt: E-Mail", section: "Kontakt", value: studio.email },
];

export default async function AdminInhalt() {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return <p>Die Vorschau nutzt die Standardpreise. Inhalte können hier nicht geändert werden.</p>;
  // Ensure defaults exist in DB
  for (const item of DEFAULT_CONTENT) {
    await prisma.siteContent.upsert({
      where: { key: item.key },
      update: {},
      create: item,
    });
  }

  const contents = await prisma.siteContent.findMany({ where: { key: { not: portraitKey } }, orderBy: { section: "asc" } });

  const grouped = contents.reduce<Record<string, typeof contents>>((acc, c) => {
    if (!acc[c.section]) acc[c.section] = [];
    acc[c.section].push(c);
    return acc;
  }, {});

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-heading font-black text-3xl text-white">Inhalte bearbeiten</h1>
        <p className="text-sm mt-1" style={{ color: "#8892A4" }}>Texte und Preise der Website anpassen</p>
      </div>

      <PortraitEditor initial={await publishedPortrait()} />
      <div className="flex flex-col gap-6">
        {Object.entries(grouped).map(([section, items]) => (
          <div key={section} className="rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="font-heading font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full inline-block" style={{ background: "linear-gradient(180deg, #3a96ed, #7C3AED)" }} />
              {section}
            </h2>
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <ContentEditor key={item.id} id={item.id} label={item.label} value={item.value} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
