import { s } from "./styles";

/** Generic line-art city edge closing the footer (replaces the source's 1.5 MB photo collage). */
const BUILDINGS: [x: number, w: number, h: number][] = [
  [0, 70, 70],
  [78, 46, 112],
  [132, 88, 84],
  [228, 54, 150],
  [430, 62, 96],
  [500, 40, 136],
  [548, 96, 70],
  [652, 58, 178],
  [718, 80, 118],
  [806, 44, 92],
  [858, 70, 158],
  [936, 92, 76],
  [1126, 60, 128],
  [1194, 84, 96],
  [1286, 48, 146],
  [1342, 98, 82],
];
const G = 200;

export function Skyline() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative mt-10 select-none md:mt-14">
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-(--lr-gold)/15 to-transparent" />
      <svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax meet" className={`${s.skylineMask} relative mx-auto block h-auto w-full max-w-[1800px]`}>
        <g fill="#fbfaf7" stroke="rgb(18 18 20 / 0.28)" strokeWidth="1">
          {BUILDINGS.map(([x, w, h]) => (
            <rect key={x} x={x} y={G - h} width={w} height={h} />
          ))}
        </g>
        <g stroke="rgb(18 18 20 / 0.1)" strokeWidth="1">
          {BUILDINGS.filter(([, , h]) => h > 100).flatMap(([x, w, h]) =>
            Array.from({ length: Math.floor((h - 16) / 18) }, (_, r) => (
              <line key={`${x}-${r}`} x1={x + 8} x2={x + w - 8} y1={G - h + 16 + r * 18} y2={G - h + 16 + r * 18} />
            )),
          )}
        </g>

        {/* Tower crane */}
        <g fill="none" stroke="rgb(18 18 20 / 0.32)" strokeWidth="1.2">
          <path d="M1062 200 V42 M1074 200 V42" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M1062 ${200 - i * 18} L1074 ${182 - i * 18}`} />
          ))}
          <path d="M1010 42 H1150 M1010 54 H1068 M1068 42 L1068 24 L1150 42 M1068 24 L1010 42" />
          <path d="M1132 42 V92" stroke="#c8941c" />
          <rect x="1124" y="92" width="16" height="12" stroke="#c8941c" />
        </g>

        {/* Truck-mounted platform working on a facade */}
        <g stroke="#121214" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" fill="#fbfaf7">
          <rect x="316" y="182" width="84" height="8" rx="1.5" />
          <path d="M380 182 V166 Q380 162 384 162 H394 Q398 162 400 166 L404 174 V182 Z" />
          <circle cx="330" cy="193" r="6" />
          <circle cx="346" cy="193" r="6" />
          <circle cx="392" cy="193" r="6" />
        </g>
        <g strokeLinecap="round">
          <line x1="336" y1="180" x2="296" y2="66" stroke="#c8941c" strokeWidth="3.5" />
          <line x1="336" y1="180" x2="318" y2="128" stroke="#121214" strokeOpacity="0.7" strokeWidth="5" />
        </g>
        <g fill="#fbfaf7" stroke="#c8941c" strokeWidth="1.3">
          <rect x="284" y="52" width="24" height="14" rx="1.5" />
        </g>
        <circle cx="296" cy="56" r="26" fill="#e8b53a" fillOpacity="0.12" />

        <line x1="0" x2="1440" y1="199.5" y2="199.5" stroke="rgb(18 18 20 / 0.3)" />
      </svg>
    </div>
  );
}
