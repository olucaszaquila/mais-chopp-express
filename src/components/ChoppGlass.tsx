/** Ilustração decorativa do caneco de chopp (SVG inline: zero requisições, LCP rápido). */
export function ChoppGlass({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <div className="absolute inset-0 -z-10 rounded-full bg-brand/25 blur-3xl" />
      <svg viewBox="0 0 320 380" className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]">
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
        <path d="M232 130h30a34 34 0 0 1 34 34v70a34 34 0 0 1-34 34h-30" fill="none" stroke="#fff8e6" strokeOpacity="0.85" strokeWidth="22" />
        {/* copo */}
        <path d="M40 100h200l-12 250a20 20 0 0 1-20 18H72a20 20 0 0 1-20-18Z" fill="#fff8e6" fillOpacity="0.14" stroke="#fff8e6" strokeOpacity="0.85" strokeWidth="6" />
        {/* cerveja */}
        <path d="M50 130h180l-10 216a14 14 0 0 1-14 13H74a14 14 0 0 1-14-13Z" fill="url(#beer)" />
        {/* bolhas */}
        {[
          [90, 330, 5, "0s"],
          [130, 340, 4, "1.2s"],
          [170, 320, 6, "2.1s"],
          [200, 335, 3.5, "0.6s"],
          [110, 300, 3, "2.8s"],
          [155, 350, 4.5, "3.3s"],
        ].map(([cx, cy, r, delay]) => (
          <circle key={`${cx}-${cy}`} className="bubble" style={{ animationDelay: delay as string }} cx={cx} cy={cy} r={r} fill="#fff8e6" fillOpacity="0.8" />
        ))}
        {/* espuma */}
        <path
          d="M30 118c-8-26 14-46 36-40 6-26 42-34 58-14 14-22 52-20 62 4 22-10 50 8 46 32 16 4 22 22 12 34-4 6-12 8-20 6H48c-12 0-20-10-18-22Z"
          fill="#fff8e6"
        />
        <circle cx="96" cy="96" r="9" fill="#f6eedb" />
        <circle cx="168" cy="90" r="12" fill="#f6eedb" />
        {/* brilho */}
        <path d="M70 150h18l-6 190H76Z" fill="url(#shine)" />
      </svg>
    </div>
  );
}
