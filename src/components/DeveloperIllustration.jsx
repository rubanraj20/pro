export function DeveloperIllustration() {
  return (
    <svg
      viewBox="0 0 420 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="about-illustration"
      role="img"
      aria-label="Developer illustration"
    >
      <defs>
        <linearGradient id="bgBlob" x1="40" y1="30" x2="370" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#695aa6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#8d82c4" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="95" y1="90" x2="325" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f4382" />
          <stop offset="100%" stopColor="#695aa6" />
        </linearGradient>
      </defs>

      {/* Soft lavender backdrop */}
      <path
        d="M66 112C86 48 164 24 238 38C314 52 384 110 374 188C364 266 296 322 214 322C132 322 44 270 42 188C41 160 54 148 66 112Z"
        fill="url(#bgBlob)"
      />

      {/* Desk surface */}
      <rect x="52" y="268" width="316" height="14" rx="7" fill="var(--primary)" fillOpacity="0.28" />

      {/* Monitor / Workspace */}
      <rect x="86" y="76" width="248" height="162" rx="14" fill="#2d2942" />
      <rect x="96" y="86" width="228" height="136" rx="8" fill="url(#screenGrad)" />

      {/* Window controls */}
      <circle cx="112" cy="101" r="4" fill="#f87171" />
      <circle cx="125" cy="101" r="4" fill="#fbbf24" />
      <circle cx="138" cy="101" r="4" fill="#4ade80" />

      {/* Code lines on monitor */}
      <rect x="112" y="120" width="76" height="9" rx="4.5" fill="#ffffff" fillOpacity="0.88" />
      <rect x="196" y="120" width="48" height="9" rx="4.5" fill="#c4b5fd" />
      <rect x="128" y="140" width="110" height="8" rx="4" fill="#e9d5ff" fillOpacity="0.85" />
      <rect x="128" y="157" width="82" height="8" rx="4" fill="#ffffff" fillOpacity="0.65" />
      <rect x="218" y="157" width="54" height="8" rx="4" fill="#a5b4fc" />
      <rect x="112" y="177" width="64" height="8" rx="4" fill="#c4b5fd" />
      <rect x="112" y="196" width="96" height="8" rx="4" fill="#ffffff" fillOpacity="0.55" />

      {/* Monitor stand */}
      <rect x="194" y="238" width="32" height="30" rx="4" fill="#484166" />
      <rect x="164" y="260" width="92" height="10" rx="5" fill="#5e548e" />

      {/* Floating SQL / Data card */}
      <rect x="268" y="168" width="104" height="72" rx="12" fill="var(--bg-card)" stroke="var(--primary)" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="284" y="208" width="12" height="20" rx="3" fill="var(--primary)" fillOpacity="0.45" />
      <rect x="303" y="196" width="12" height="32" rx="3" fill="var(--primary)" fillOpacity="0.72" />
      <rect x="322" y="184" width="12" height="44" rx="3" fill="var(--primary)" />
      <rect x="341" y="201" width="12" height="27" rx="3" fill="#8b7ec8" />

      {/* Floating code badge */}
      <rect x="44" y="154" width="76" height="46" rx="12" fill="var(--bg-card)" stroke="var(--primary)" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M68 171L59 177L68 183" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 171L105 177L96 183" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M85 168L79 186" stroke="#8b7ec8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Coffee mug */}
      <rect x="92" y="238" width="28" height="30" rx="5" fill="var(--primary)" />
      <path d="M120 245H125C128 245 130 247.5 130 250.5V255.5C130 258.5 128 261 125 261H120" stroke="var(--primary)" strokeWidth="3" />
    </svg>
  )
}
