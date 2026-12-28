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

const siteUrl = "https://coresites-studio.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CoreSites Studio | Webdesign für Zeven und Umgebung",
    template: "%s | CoreSites Studio",
  },
  description:
    "Websites für lokale Betriebe in Zeven und Umgebung. Entdecke Beispiele, vergleiche Preise und frag dein Projekt direkt bei CoreSites Studio an.",
  authors: [{ name: "CoreSites Studio", url: siteUrl }],
  creator: "CoreSites Studio",
  publisher: "CoreSites Studio",
  robots: process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ? { index: false, follow: false } : {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "CoreSites Studio",
    title: "CoreSites Studio | Professionelles Webdesign & Webentwicklung",
    description:
      "Moderne, schnelle Websites für Unternehmen. Webdesign, Next.js-Entwicklung und SEO aus einer Hand — mit persönlichem Support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreSites Studio | Webdesign für Zeven und Umgebung",
    description:
      "Professionelles Webdesign & Webentwicklung. Moderne Websites mit Next.js, SEO und UI/UX-Design.",
    creator: "@coresites",
  },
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
