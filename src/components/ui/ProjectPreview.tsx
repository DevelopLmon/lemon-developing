"use client";

import { useState } from "react";

// A single, locally drawn illustration. Replaying only remounts the SVG.
export default function ProjectPreview() {
  const [take, replay] = useState(0);
  return (
    <div className="cs-showcase">
      <div className="cs-window">
        <div className="cs-chrome cs-build-bar">
          <i/><i/><i/>
          <span>Vom Entwurf zur Website</span>
          <button type="button" aria-label="Website-Aufbau erneut abspielen" title="Erneut abspielen"
            onClick={() => replay(n => n + 1)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5v6h6M4 11a8.3 8.3 0 1 1 2 7"/>
            </svg>
          </button>
        </div>
        <svg key={take} viewBox="0 0 640 410" className="cs-build" role="img"
          aria-label="Aus einem leeren Browserfenster entsteht eine Website für Bergtouren mit Navigation, Bergpanorama und Tourenauswahl.">
          <defs>
            <linearGradient id="cs-sky" x2="0" y2="1">
              <stop stopColor="#648fc4"/><stop offset=".46" stopColor="#f4bcae"/><stop offset=".69" stopColor="#ffdeae"/>
            </linearGradient>
            <linearGradient id="cs-shade">
              <stop stopColor="#071e39" stopOpacity=".92"/><stop offset=".76" stopColor="#172849" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="cs-rock" x2=".25" y2="1">
              <stop stopColor="#655883"/><stop offset="1" stopColor="#233f62"/>
            </linearGradient>
            <path id="cs-fir" d="M0 0l-4 14 2-1-5 11 4-2-7 14 6-2-9 16 11-2v6h4v-6l11 2-9-16 6 2-7-14 4 2-5-11 2 1z"/>
          </defs>
          <rect width="640" height="410" fill="#101d32"/>
          <g className="build-sketch" stroke="#719ac9" fill="#243854">
            <rect x="36" y="24" width="116" height="18" rx="4"/>
            <path d="M358 33h58m24 0h58m24 0h74M0 67H640M36 67v343M604 67v343"/>
            <rect x="36" y="137" width="245" height="44" rx="5"/>
            <rect x="36" y="196" width="191" height="44" rx="5"/>
            <rect x="36" y="276" width="154" height="41" rx="20"/>
            <path d="M337 110h239v225H337zM337 110l239 225m0-225L337 335" fill="none"/>
          </g>
          <g className="build-art">
            <rect width="640" height="410" fill="url(#cs-sky)"/>
            <circle cx="414" cy="158" r="67" fill="#ffe2bc" opacity=".22"/>
            <circle cx="414" cy="158" r="49" fill="#fff1cd"/>
            <path fill="#fbe1d2" opacity=".52" d="M290 139l96-5 59 3-86 3zm176-28 97-7 33 4-75 3zM265 174l116-4 70 4z"/>
            <path fill="#a589a0" d="M0 241l100-62 119 23 48-38 28 18 21-9 42 39 36-19 65 21 68-46 61 19 52-45v268H0z"/>
            <path fill="#817897" d="M0 262l177-83 82 48 59-33 42 34 60-10 73-43 78 22 69-37v250H0z"/>
            <path fill="url(#cs-rock)" d="M191 332l125-66 37-3 29-20 18-3 36-44 12 3 19-25 11-4 37-52 17 26 9 2 25 36 7-4 16 16 18-12 33 27v201H191z"/>
            <path fill="#c69098" d="M353 263l47-23 36-44 12 3 19-25 11-4 37-52-12 47-18 17-11 33-14-10-22 35-27 4-44 37z"/>
            <path fill="#fff0de" d="M414 223l22-27 12 3 19-25 11-4 37-52 17 26 9 2 25 36-32-24-4 10-17-27-6 28-12 17 4-24-19 24-9-2-17 28-2-8-10 18-6-14z"/>
            <path fill="#263958" d="M409 286l46-32 31-55-3 35 33-77 21 62 8-8 22 22 33-14 40 14v177H278z"/>
            <path fill="#395575" d="M0 222l149 38 66 44 87 9 85-24 57-1 52-21 56-3 88-38v184H0z"/>
            <path fill="#162e4b" d="M0 244l96 16 102 51 142 47 103-36 81-9 116-53v150H0z"/>
            <g fill="#0b2138">
              {Array.from({ length: 76 }, (_, i) => {
                const x = 340 + i * 4.2;
                const y = 410 - (x - 340) * .32;
                const h = 9 + ((i * 43) % 29) * (x - 305) / 170;
                return <use key={i} href="#cs-fir" transform={`translate(${x} ${y-h}) scale(${h/50})`}/>;
              })}
              <path d="M330 410l310-100v100z"/>
              <use href="#cs-fir" transform="translate(593 213) scale(2.4)"/>
              <use href="#cs-fir" transform="translate(627 178) scale(3.2)"/>
            </g>
            <rect width="640" height="410" fill="url(#cs-shade)"/>
          </g>
          <g fill="white" fontFamily="Arial,sans-serif">
            <g className="build-nav">
              <path d="M36 43l12-21 12 21H36m15-15 5-7 13 22h-6" fill="none" stroke="white" strokeWidth="2"/>
              <text x="79" y="39" fontWeight="700" fontSize="17" letterSpacing="2">NORDGRAT</text>
              <path className="build-menu" d="M566 24h36m-36 16h36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              <g className="build-links" fontSize="14"><text x="371" y="39">Touren</text><text x="453" y="39">Über uns</text><text x="555" y="39">Kontakt</text></g>
              <path d="M36 66H604" stroke="white" opacity=".3"/>
            </g>
            <g className="build-heading" fontFamily="Georgia,serif" fontSize="78" letterSpacing="-3">
              <text x="34" y="185">Hoch</text><text x="34" y="254" fontStyle="italic">hinaus.</text>
            </g>
            <g className="build-cta">
              <rect x="36" y="280" rx="23" width="186" height="46" fill="#fff9ee"/>
              <text x="56" y="309" fontSize="16" fill="#152a40" fontWeight="600">Tour entdecken</text>
              <path d="M185 309l12-12m-12 0h12v12" fill="none" stroke="#152a40" strokeWidth="2"/>
            </g>
          </g>
          <path className="build-pointer" d="M0 0l9 29 5-11 12-3z" fill="#fff" stroke="#14203c" strokeWidth="1.7" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="cs-build-caption">Animiertes Designbeispiel</span>
    </div>
  );
}
