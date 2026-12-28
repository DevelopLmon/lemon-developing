// The same open circular form as the wordmark, seen in perspective.
// Render the ribs once on the server. Only the containing plane moves.
const shell = "M 416 154 A 193 232 0 1 0 416 446 L 343 386 A 104 131 0 1 1 343 214 Z";
const ring = "M 371 184 A 149 181 0 1 0 371 416 L 353 402 A 126 159 0 1 1 353 198 Z";

export default function Core() {
  return (
    <div className="cs-art" aria-hidden="true">
      <svg viewBox="0 0 640 610" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <linearGradient id="cs-depth" x1="0" x2="0.13" y2="1">
            <stop stopColor="#0d427a"/><stop offset=".09" stopColor="#69ddff"/>
            <stop offset=".17" stopColor="#226feb"/><stop offset=".27" stopColor="#111f67"/>
            <stop offset=".44" stopColor="#7accff"/><stop offset=".51" stopColor="#3655db"/>
            <stop offset=".61" stopColor="#182476"/><stop offset=".73" stopColor="#291e70"/>
            <stop offset=".86" stopColor="#9559f0"/><stop offset=".93" stopColor="#261d67"/>
            <stop offset="1" stopColor="#6740ef"/>
          </linearGradient>
          <linearGradient id="cs-face" x1=".8" y1=".02" x2=".28" y2="1">
            <stop stopColor="#88f0ff"/><stop offset=".13" stopColor="#2486fa"/>
            <stop offset=".35" stopColor="#154bd7"/><stop offset=".6" stopColor="#5776ff"/>
            <stop offset=".8" stopColor="#5943db"/><stop offset="1" stopColor="#aa72ff"/>
          </linearGradient>
          <linearGradient id="cs-cut" x2="0" y2="1">
            <stop stopColor="#6be7ff"/><stop offset=".25" stopColor="#038acf"/>
            <stop offset=".3" stopColor="#243ba0"/><stop offset=".64" stopColor="#795afa"/>
            <stop offset=".82" stopColor="#dcabff"/><stop offset="1" stopColor="#6c39d7"/>
          </linearGradient>
          <linearGradient id="cs-rim" x1="0" x2="1" y2="0.82">
            <stop stopColor="#81ddff"/><stop offset=".18" stopColor="#ecfeff"/>
            <stop offset=".5" stopColor="#5784ff"/><stop offset=".76" stopColor="#beafff"/>
            <stop offset="1" stopColor="#df9cff"/>
          </linearGradient>
          <radialGradient id="cs-halo">
            <stop stopColor="#3477ff" stopOpacity=".4"/><stop offset="1" stopColor="#3035f0" stopOpacity="0"/>
          </radialGradient>
          <path id="cs-shape" d={shell} />
          <mask id="cs-hole"><use href="#cs-shape" fill="white"/><path d={ring} fill="black"/></mask>
        </defs>
        <ellipse cx="320" cy="298" rx="316" ry="298" fill="url(#cs-halo)" />
        <g transform="rotate(-13 320 305)">
          {Array.from({ length: 31 }, (_, i) => {
            const d = 30 - i;
            return <use key={d} href="#cs-shape" transform={`translate(${d * 4} ${d * 1.1 - 17})`}
              fill="url(#cs-depth)" stroke="url(#cs-rim)" strokeWidth={d % 5 === 0 ? 1.7 : 1}
              strokeOpacity={d % 5 === 0 ? 0.94 : 0.55} />;
          })}
          <g transform="translate(0 -17)">
            <path d="M343 214l120 33 73-60-120-33Z M343 386l120 33 73 60-120-33Z" fill="url(#cs-cut)" stroke="url(#cs-rim)" strokeWidth="2"/>
            {Array.from({length: 29}, (_, i) => (
              <path key={i} d="M343 214l73-60M343 386l73 60" transform={`translate(${(i+1)*4} ${(i+1)*1.1})`} stroke="#fff" opacity=".27"/>
            ))}
            <use href="#cs-shape" fill="url(#cs-face)" mask="url(#cs-hole)"/>
            <use href="#cs-shape" stroke="url(#cs-rim)" strokeWidth="3" />
            <path d={ring} fill="#090a32" fillOpacity=".53" stroke="url(#cs-rim)" strokeWidth="2"/>
            <path d="M409 149Q226 -24 100 175Q53 259 85 374Q116 231 233 183Q307 151 409 149" fill="#e1fbff" opacity=".095"/>
          </g>
        </g>
      </svg>
    </div>
  );
}
