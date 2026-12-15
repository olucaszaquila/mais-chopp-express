/**
 * Ilustração do caneco de chopp com o logo da marca (SVG inline: zero requisições, LCP rápido).
 * O logo vai com as cores invertidas (fundo escuro, letras amarelas) para destacar sobre o chopp.
 */
export function ChoppGlass({ className = "" }: { className?: string }) {
  const ink = "#130911";
  const brand = "#f4bc21";
  const foam = "#fff8e6";

  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-brand/25 blur-3xl" />
      <svg
        viewBox="0 0 320 380"
        role="img"
        aria-label="Caneco de chopp com o logo da Mais Chopp Express"
        className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="beer" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffd45c" />
            <stop offset="1" stopColor="#d99a08" />
          </linearGradient>
          <linearGradient id="shine" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* alça */}
        <path d="M232 130h30a34 34 0 0 1 34 34v70a34 34 0 0 1-34 34h-30" fill="none" stroke={foam} strokeOpacity="0.85" strokeWidth="22" />
        {/* copo */}
        <path d="M40 100h200l-12 250a20 20 0 0 1-20 18H72a20 20 0 0 1-20-18Z" fill={foam} fillOpacity="0.14" stroke={foam} strokeOpacity="0.85" strokeWidth="6" />
        {/* cerveja */}
        <path d="M50 130h180l-10 216a14 14 0 0 1-14 13H74a14 14 0 0 1-14-13Z" fill="url(#beer)" />
        {/* bolhas (sobem por trás do logo) */}
        {[
          [80, 345, 5, "0s"],
          [118, 352, 4, "1.2s"],
          [168, 348, 6, "2.1s"],
          [204, 338, 3.5, "0.6s"],
          [96, 320, 3, "2.8s"],
          [150, 355, 4.5, "3.3s"],
          [190, 352, 3, "1.7s"],
          [72, 300, 3.5, "3.9s"],
          [212, 300, 4, "2.4s"],
        ].map(([cx, cy, r, delay]) => (
          <circle key={`${cx}-${cy}`} className="bubble" style={{ animationDelay: delay as string }} cx={cx} cy={cy} r={r} fill={foam} fillOpacity="0.8" />
        ))}
        {/* logo: círculo escuro com aro e letras amarelas */}
        <g transform="translate(140 242)">
          <circle r="66" fill={ink} stroke={brand} strokeWidth="5" />
          <circle r="57" fill="none" stroke={brand} strokeOpacity="0.35" strokeWidth="1.5" />
          <g transform="rotate(-7)">
            <text
              y="4"
              textAnchor="middle"
              fill={brand}
              style={{ fontFamily: "var(--font-display)", fontSize: 34, letterSpacing: "-0.5px" }}
            >
              <tspan style={{ fontSize: 40 }} dy="2">
                +
              </tspan>
              <tspan dy="-2">Chopp</tspan>
            </text>
            <text
              y="22"
              textAnchor="middle"
              fill={brand}
              style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: 8.5, fontWeight: 800, letterSpacing: "3.2px" }}
            >
              EXPRESS
            </text>
          </g>
        </g>
        {/* espuma */}
        <path
          d="M30 118c-8-26 14-46 36-40 6-26 42-34 58-14 14-22 52-20 62 4 22-10 50 8 46 32 16 4 22 22 12 34-4 6-12 8-20 6H48c-12 0-20-10-18-22Z"
          fill={foam}
        />
        <circle cx="96" cy="96" r="9" fill="#f6eedb" />
        <circle cx="168" cy="90" r="12" fill="#f6eedb" />
        {/* brilho */}
        <path d="M70 150h18l-6 190H76Z" fill="url(#shine)" />
      </svg>
    </div>
  );
}
