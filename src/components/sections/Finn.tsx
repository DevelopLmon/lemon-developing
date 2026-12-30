"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useInquiry } from "./InquiryProvider";

const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";

export default function Finn({ online, customerView = false }: { online: boolean; customerView?: boolean }) {
  const { prices } = useInquiry();
  const section = useRef<HTMLElement>(null);
  const [loadChat, setLoadChat] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  // The host reserves the chat's full height, including before the module loads.
  useEffect(() => {
    const target = section.current;
    if (!target || location.hash === "#finn" || !("IntersectionObserver" in window)) {
      setLoadChat(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setLoadChat(true);
    }, { rootMargin: "1200px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="finn" className="cs-section cs-finn-stage" aria-labelledby="finn-title"
      onFocusCapture={() => setLoadChat(true)}>
      <div className="cs-wrap cs-split">
        <div>
          <p className="cs-kicker">Interaktive Demo</p>
          <h2 id="finn-title">Frag Finn.</h2>
          <p className="cs-lead">Finn ist der digitale Assistent von CoreSites Studio. Frag ihn nach Preisen, vergleiche Pakete und übernimm deine Auswahl ins Formular.</p>
          <p className="cs-lead">Wechsle zur fiktiven Café-Demo und frag nach einem Tisch für vier. So könnte Finn auf deiner Website aussehen.</p>
          <p className="cs-caption">Finn ordnet deine Frage auf deinem Gerät einem Thema zu und zeigt vorbereitete Antworten. {preview && !customerView ? "Nutze nur Beispieldaten. Die Vorschau verschickt keine Anfragen." : "Erst du sendest das Formular ab."} {online && !preview && "Nur mit deiner Zustimmung geht die letzte offene Frage an OpenAI. Nutze dafür keine persönlichen Daten."} <a className="cs-inline-link" href={preview ? "/datenschutz.html#finn" : "/datenschutz#finn"}>Datenschutz bei Finn</a></p>
        </div>
        {unavailable ?
          <p>Finn konnte nicht geladen werden. <a className="cs-inline-link" href="#kontakt">Zum Kontaktformular</a></p> :
          createElement("finn-chat", {
            "data-studio": JSON.stringify(prices),
            "data-preview": preview && !customerView ? "1" : "0",
            "data-online": online && !preview ? "1" : "0",
          }, loadChat ? "Finn wird geladen … " : "Für den Chat bitte JavaScript aktivieren. ", <a href="#kontakt" className="cs-inline-link">Persönlicher Kontakt</a>)}
      </div>
      {loadChat && <Script src="/finn/widget.mjs" type="module" strategy="afterInteractive" onError={() => setUnavailable(true)} />}
    </section>
  );
}
