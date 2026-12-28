"use client";

import Image from "next/image";
import { useState, useRef } from "react";

const links = [
  ["Projekte", "#portfolio"], ["Leistungen", "#services"], ["Ablauf", "#ablauf"],
  ["Preise", "#pakete"], ["Finn fragen", "#finn"], ["FAQ", "#faq"],
];

export function Brand() {
  return (
    <a className="cs-brand" href="#start" aria-label="CoreSites Studio, Startseite">
      <Image src="/coresites-studio.svg" alt="CoreSites Studio" width={216} height={40} loading="eager" unoptimized />
    </a>
  );
}

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="cs-top" onKeyDown={e => {
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
        toggle.current?.focus();
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); }}>
      <div className="cs-wrap cs-bar" onClick={e => {
        if ((e.target as Element).closest("a")) setExpanded(false);
      }}>
        <Brand />
        <button type="button" ref={toggle} className="cs-menu" aria-expanded={expanded}
          aria-controls="cs-links" aria-label={expanded ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setExpanded(!expanded)}>
          <span /><span />
        </button>
        <nav id="cs-links" aria-label="Hauptnavigation" data-visible={expanded}>
          {links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
        </nav>
        <a className="cs-button cs-outline" href="#kontakt">Projekt anfragen</a>
      </div>
    </header>
  );
}
