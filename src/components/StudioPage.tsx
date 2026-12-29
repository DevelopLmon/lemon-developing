import Image from "next/image";
import type { ReactNode } from "react";
import { studio } from "@/lib/studio";
import "@/app/studio.css";

export function Address() {
  return <address>{studio.owner} · {studio.name}<br/>{studio.street}<br/>{studio.postcode} {studio.city}<br/>
    <a href={studio.tel}>{studio.phone}</a><br/><a href={"mailto:"+studio.email}>{studio.email}</a></address>;
}

export default function StudioPage({ title, children, label = "CoreSites Studio" }:{title:string;children:ReactNode;label?:string}) {
  const suffix = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1" ? ".html" : "";
  return (
    <div className="studio cs-document">
      <header><a href="/"><Image src="/coresites-studio.svg" width={196} height={36} alt="CoreSites Studio zur Startseite" /></a>
        <a className="cs-inline-link" href="/">Zur Startseite</a></header>
      <main>
        <p className="cs-kicker">{label}</p>
        <h1>{title}</h1>
        {children}
      </main>
      <footer><a className="cs-inline-link" href={"/impressum" + suffix}>Impressum</a>
        <a className="cs-inline-link" href={"/datenschutz" + suffix}>Datenschutz</a>
        <a className="cs-inline-link" href="/#kontakt">Kontakt</a></footer>
    </div>
  );
}
