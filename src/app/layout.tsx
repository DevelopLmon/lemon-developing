import { siteUrl } from "@/lib/studio";
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = "Webdesign & KI-Chatbots in Zeven | CoreSites Studio";
const description = "Websites, KI-Chatbots und Betreuung für lokale Unternehmen in Zeven und Umgebung. Entdecke die Bademühlen-Demo und vereinbare ein kostenloses Erstgespräch.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default:title, template:"%s | CoreSites Studio" },
  description,
  authors: [{ name:"CoreSites Studio", url:siteUrl }],
  robots: process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ? {index:false, follow:false} : {index:true, follow:true},
  openGraph:{ type:"website", locale:"de_DE", url:siteUrl, siteName:"CoreSites Studio", title, description,
    images:[{url:siteUrl+"/opengraph-image",width:1200,height:630,alt:"CoreSites Studio in Zeven"}] },
  twitter:{ card:"summary_large_image", title, description, images:[siteUrl+"/opengraph-image"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
