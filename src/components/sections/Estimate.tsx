"use client";

import { taxNotice } from "@/lib/studio";

import { chosenServices, euro, priceEstimate } from "@/lib/offers";
import { useInquiry } from "./InquiryProvider";

export default function Estimate({ compact = false }: { compact?: boolean }) {
  const { prices, choice, extras } = useInquiry();
  const { once, monthly } = priceEstimate(prices, choice, extras);
  const selected = chosenServices(choice, extras);
  return (
    <div aria-live="polite" aria-atomic="true">
      {selected && (
        <div className={compact ? "cs-quote cs-compact" : "cs-quote"}>
          <div>
            <strong>{selected}</strong>
            <p className="cs-sums">
              {once > 0 && <span>Einmalig ab <b>{euro(once)}</b></span>}
              {monthly > 0 && <span>Monatlich ab <b>{euro(monthly)}</b></span>}
            </p>
            <p className="cs-note">{taxNotice}{extras.chatbot && " Mögliche KI-Nutzungskosten kommen hinzu."}
              {extras.care && choice && " Die Betreuung beginnt nach dem enthaltenen Support oder der Wartung."}
            </p>
          </div>
          {!compact && <a className="cs-button" href="#kontakt">Auswahl anfragen</a>}
        </div>
      )}
    </div>
  );
}
