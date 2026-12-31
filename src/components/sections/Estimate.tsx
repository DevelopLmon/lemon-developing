"use client";

import { useEffect, useRef } from "react";
import { taxNotice } from "@/lib/studio";

import { chosenServices, euro, priceEstimate } from "@/lib/offers";
import { useInquiry } from "./InquiryProvider";

export default function Estimate({ compact = false }: { compact?: boolean }) {
  const { prices, choice, extras, topic } = useInquiry();
  const custom = topic === "software" || topic === "automation";
  const { once, monthly } = priceEstimate(prices, choice, extras);
  const selected = chosenServices(choice, extras);
  const mark = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const icon = mark.current;
    if (!icon || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Finn may start the handoff several screens above the price summary.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      icon.classList.add("cs-checked");
    });
    observer.observe(icon);
    return () => observer.disconnect();
  }, [selected]);
  return (
    <div aria-live="polite" aria-atomic="true">
      {selected && (
        <div className={compact ? "cs-quote cs-compact" : "cs-quote"}>
          <div>
            {custom && (
              <p className="cs-note">
                {topic === "software" ? "Software" : "Automatisierung"} kalkuliere ich separat.
                Die Beträge gelten nur für deine weitere Auswahl.
              </p>
            )}
            <strong className="cs-summary" key={selected}>
              <svg ref={mark} className="cs-confirm" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".16" />
                <path d="m5.5 10 3 3 6-6" pathLength="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {selected}
            </strong>
            <p className="cs-sums">
              {once > 0 && <span>Einmalig ab <b>{euro(once)}</b></span>}
              {monthly > 0 && <span>Monatlich ab <b>{euro(monthly)}</b></span>}
            </p>
            <p className="cs-note">Unverbindliche Schätzung. {taxNotice}{extras.chatbot && " Nur bei vereinbarter externer KI können zusätzliche Nutzungsgebühren anfallen."}
              {extras.care && choice && " Die Betreuung beginnt nach dem enthaltenen Support oder der Wartung."}
            </p>
          </div>
          {!compact && <a className="cs-button" href="#kontakt">Auswahl anfragen</a>}
        </div>
      )}
    </div>
  );
}
