/** Abstract street map (decorative, no real location). */
export function MapArt({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <svg viewBox="0 0 400 240" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="240" fill={dark ? "#1d2027" : "#eef1f4"} />
      <path d="M0 170 C 80 150, 140 200, 220 185 S 340 150, 400 165 V240 H0Z" fill={dark ? "#232a36" : "#d6e6f3"} />
      <g stroke={dark ? "#2c313b" : "#fff"} strokeLinecap="round" fill="none">
        <path d="M-10 60 L410 95" strokeWidth="9" />
        <path d="M60 -10 L120 250" strokeWidth="7" />
        <path d="M250 -10 L210 250" strokeWidth="9" />
        <path d="M-10 130 L410 120" strokeWidth="5" />
        <path d="M330 -10 L360 250" strokeWidth="5" />
        <path d="M160 -10 C 170 60, 150 120, 175 250" strokeWidth="4" />
      </g>
      <g fill={dark ? "#262a32" : "#e2e6ec"}>
        <rect x="132" y="70" width="60" height="36" rx="6" />
        <rect x="262" y="40" width="54" height="44" rx="6" />
        <rect x="20" y="78" width="34" height="40" rx="6" />
        <rect x="262" y="104" width="60" height="30" rx="6" />
      </g>
    </svg>
  );
}
