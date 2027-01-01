"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { navigation } from "@/lib/studio";

export function Brand({ href = "#start" }: { href?: string } = {}) {
  return (
    <a className="cs-brand" href={href} aria-label="CoreSites Studio, Startseite">
      <Image src="/coresites-studio.svg" alt="CoreSites Studio" width={216} height={40} loading="eager" unoptimized />
    </a>
  );
}

export default function Navbar({ homeHref = "" }: { homeHref?: string } = {}) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#inhalt > section[id]"));
    let frame = 0;
    function evaluate() {
      frame = 0;
      const line = Math.max(100, Math.min(230, window.innerHeight * .28));
      const section = sections.filter(item => item.getBoundingClientRect().top <= line).pop()?.id;
      setActive(section === "extras" ? "pakete" : section || "");
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(evaluate); };
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    };
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    sections.forEach(section => observer?.observe(section));
    window.addEventListener("scroll", schedule, { passive:true });
    window.addEventListener("resize", schedule);
    document.addEventListener("pointerdown", closeOutside);
    evaluate();
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("pointerdown", closeOutside);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={header} className="cs-top" onKeyDown={e => {
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
        toggle.current?.focus();
      }
    }} onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
    }}>
      <div className="cs-wrap cs-bar" onClick={e => {
        if ((e.target as Element).closest("a")) setExpanded(false);
      }}>
        <Brand href={homeHref || "#start"} />
        <button type="button" ref={toggle} className="cs-menu" aria-expanded={expanded}
          aria-controls="cs-links" aria-label={expanded ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setExpanded(!expanded)}>
          <span /><span />
        </button>
        <nav id="cs-links" aria-label="Hauptnavigation" data-visible={expanded}>
          {navigation.map(([label, id]) => <a key={id} href={homeHref + "#" + id}
            aria-current={active === id ? "location" : undefined}>{label}</a>)}
        </nav>
        <a className="cs-button" href={homeHref + "#kontakt"} aria-current={active === "kontakt" ? "location" : undefined}>Projekt anfragen</a>
      </div>
    </header>
  );
}
