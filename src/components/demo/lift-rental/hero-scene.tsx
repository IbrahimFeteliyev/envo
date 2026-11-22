import type { CSSProperties } from "react";
import { s } from "./styles";

/**
 * Line-art city block with generic towers and a truck-mounted platform that
 * raises its boom to 65 m on load. Pure SVG + CSS keyframes, no JS.
 *
 * Vertical scale: ground at y=600, 65 m at y=213 → ~5.95 px per metre.
 * viewBox starts at y=150, so the altimeter marker's CSS `top` maps as
 * (y - 150) / 470.
 */
const GROUND = 600;
const PX_PER_M = (GROUND - 213) / 65;
const VIEW_TOP = 150;
const VIEW_H = 470;
const ticks = Array.from({ length: 14 }, (_, i) => i * 5);

const pct = (y: number) => `${(((y - VIEW_TOP) / VIEW_H) * 100).toFixed(2)}%`;
const d = (ms: number) => ({ "--lr-d": `${ms}ms` }) as CSSProperties;

export function HeroScene({ unit }: { unit: string }) {
  return (
    <div className="relative aspect-[640/470] w-full select-none" aria-hidden="true">
      <svg viewBox={`0 ${VIEW_TOP} 640 ${VIEW_H}`} className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="lr-hs-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8b53a" stopOpacity="0.18" />
            <stop offset="1" stopColor="#e8b53a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="lr-hs-glow">
            <stop offset="0" stopColor="#f5d27a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f5d27a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background buildings */}
        <g fill="none" stroke="rgb(18 18 20 / 0.18)" strokeWidth="1">
          <rect className={s.draw} pathLength={1} style={d(0)} x="16" y="452" width="62" height="148" />
          <rect className={s.draw} pathLength={1} style={d(120)} x="232" y="392" width="54" height="208" />
          <rect className={s.draw} pathLength={1} style={d(240)} x="488" y="420" width="70" height="180" />
          <rect className={s.draw} pathLength={1} style={d(320)} x="566" y="484" width="44" height="116" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => (
            <line key={`a${r}`} x1="240" x2="278" y1={408 + r * 22} y2={408 + r * 22} className={s.sceneLate} stroke="rgb(18 18 20 / 0.09)" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <line key={`b${r}`} x1="496" x2="550" y1={440 + r * 24} y2={440 + r * 24} className={s.sceneLate} stroke="rgb(18 18 20 / 0.09)" />
          ))}
        </g>

        {/* Generic towers */}
        <g fill="url(#lr-hs-fade)" stroke="#c8941c" strokeOpacity="0.85" strokeWidth="1.2" strokeLinejoin="round">
          <path className={s.draw} pathLength={1} style={d(200)} d="M300 600 V306 L350 286 V600 Z" />
          <path className={s.draw} pathLength={1} style={d(350)} d="M362 600 V236 L376 222 H400 L414 236 V600 Z" />
          <path className={s.draw} pathLength={1} style={d(500)} d="M424 600 V348 H434 V322 H460 V348 H470 V600 Z" />
        </g>
        <g stroke="#c8941c" strokeOpacity="0.5" strokeWidth="1">
          <line className={s.draw} pathLength={1} style={d(900)} x1="388" x2="388" y1="222" y2="196" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => (
            <line key={`t${r}`} className={s.sceneLate} x1="370" x2="406" y1={262 + r * 28} y2={262 + r * 28} strokeOpacity="0.25" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
            <line key={`u${r}`} className={s.sceneLate} x1="308" x2="342" y1={330 + r * 30} y2={330 + r * 30} strokeOpacity="0.22" />
          ))}
        </g>
        {/* A few lit windows */}
        <g fill="#e8b53a">
          <rect className={s.sceneGlow} x="384" y="330" width="6" height="3" />
          <rect className={s.sceneGlow} x="444" y="452" width="6" height="3" style={{ animationDelay: "3700ms, 4600ms" }} />
          <rect className={s.sceneGlow} x="318" y="410" width="6" height="3" style={{ animationDelay: "3800ms, 5200ms" }} />
        </g>

        {/* Ground */}
        <line className={s.draw} pathLength={1} x1="0" x2="640" y1={GROUND} y2={GROUND} stroke="rgb(18 18 20 / 0.34)" />

        {/* Truck (cab on the right, boom folds forward over it) */}
        <g stroke="#121214" strokeWidth="1.4" strokeLinejoin="round" fill="#ffffff">
          <path d="M226 574 L222 598 M80 574 L74 598" fill="none" strokeOpacity="0.7" />
          <path d="M66 598h18M214 598h18" strokeOpacity="0.7" />
          <rect x="60" y="560" width="190" height="14" rx="2" />
          <path d="M206 560 V524 Q206 518 212 518 H232 Q240 518 244 526 L252 544 V560 Z" />
          <path d="M213 526 H231 L240 542 H213 Z" fill="none" strokeOpacity="0.6" />
          <rect x="88" y="546" width="54" height="14" rx="2" />
          <circle cx="98" cy="585" r="13" />
          <circle cx="130" cy="585" r="13" />
          <circle cx="226" cy="585" r="13" />
          <circle cx="98" cy="585" r="4" fill="none" strokeOpacity="0.5" />
          <circle cx="130" cy="585" r="4" fill="none" strokeOpacity="0.5" />
          <circle cx="226" cy="585" r="4" fill="none" strokeOpacity="0.5" />
        </g>

        {/* Boom: pivot at (115, 544) */}
        <g transform="translate(115 544)">
          <g className={s.sceneBoom}>
            <rect x="-14" y="-7" width="300" height="14" rx="3" fill="#ffffff" stroke="#121214" strokeWidth="1.4" />
            <line x1="20" x2="270" y1="0" y2="0" stroke="#121214" strokeOpacity="0.25" />
            <g className={s.sceneTele}>
              <rect x="218" y="-4.5" width="114" height="9" rx="2" fill="#ffffff" stroke="#c8941c" strokeWidth="1.3" />
              <g transform="translate(330 0)">
                <g className={s.sceneBasket}>
                  <circle cx="20" cy="-18" r="34" fill="url(#lr-hs-glow)" className={s.sceneGlow} />
                  <path d="M0 0 V-6" stroke="#c8941c" strokeWidth="2" />
                  <rect x="-4" y="-30" width="44" height="24" rx="2" fill="#ffffff" stroke="#c8941c" strokeWidth="1.6" />
                  <path d="M-4 -20 H40 M10 -30 V-6 M25 -30 V-6" stroke="#c8941c" strokeOpacity="0.6" />
                  <circle cx="14" cy="-38" r="4.5" fill="#121214" />
                  <path d="M14 -33 V-26" stroke="#121214" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </g>
            </g>
          </g>
          <circle r="7" fill="#ffffff" stroke="#121214" strokeWidth="1.4" />
        </g>

        {/* Altimeter */}
        <g className={s.sceneLate} stroke="rgb(18 18 20 / 0.40)">
          <line x1="632" x2="632" y1={GROUND} y2={GROUND - 65 * PX_PER_M} />
          {ticks.map((m) => {
            const y = GROUND - m * PX_PER_M;
            return <line key={m} x1={m % 15 === 0 ? 620 : 626} x2="632" y1={y} y2={y} />;
          })}
        </g>
      </svg>

      {/* Altimeter readout (HTML so it can use a CSS counter) */}
      <div
        className={`${s.sceneMarker} absolute flex -translate-y-1/2 items-center`}
        style={{ "--lr-from": pct(GROUND), "--lr-to": pct(GROUND - 65 * PX_PER_M), right: `${(8 / 640) * 100}%` } as CSSProperties}
      >
        <span className={`${s.display} rounded-full bg-(--lr-gold) px-2.5 py-1 text-xs font-semibold text-(--lr-ink) tabular-nums`}>
          <span className={s.sceneAlt} /> {unit}
        </span>
        <span className="h-px w-5 bg-(--lr-gold)" />
      </div>
    </div>
  );
}
