/**
 * Small, decorative Jaipur line-art motifs.
 * All are aria-hidden, use `currentColor`, and are meant to be shown faintly
 * (low opacity, corners, dividers) — accents, never the focal point.
 */
import { cn } from "@/lib/utils";

type MotifProps = { className?: string };

/* ---------- Hawa Mahal: stepped facade of tiny arched jharokha windows ---------- */
const HM_TIERS = [184, 152, 120, 88, 56];
const HM_BASE = 160;
const HM_TIER_H = 24;

function hawaMahalWindows() {
  const paths: string[] = [];
  HM_TIERS.forEach((w, i) => {
    const x0 = 100 - w / 2;
    const yb = HM_BASE - i * HM_TIER_H - 5;
    const n = Math.floor((w - 8) / 13);
    const step = w / n;
    for (let k = 0; k < n; k++) {
      const cx = x0 + step * (k + 0.5);
      paths.push(
        `M${cx - 3.5} ${yb}V${yb - 8}Q${cx - 3.5} ${yb - 12} ${cx} ${yb - 13.5}Q${cx + 3.5} ${yb - 12} ${cx + 3.5} ${yb - 8}V${yb}`
      );
    }
  });
  return paths.join("");
}
const HM_WINDOWS = hawaMahalWindows();

export function HawaMahal({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 200 170"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      {HM_TIERS.map((w, i) => {
        const x0 = 100 - w / 2;
        const top = HM_BASE - (i + 1) * HM_TIER_H;
        return (
          <g key={w}>
            <rect x={x0} y={top} width={w} height={HM_TIER_H} />
            {/* little domed chhatris at each tier's corners */}
            {[x0 + 6, x0 + w - 6].map((cx) => (
              <path
                key={cx}
                d={`M${cx - 4} ${top}Q${cx - 4} ${top - 6} ${cx} ${top - 7}Q${cx + 4} ${top - 6} ${cx + 4} ${top}M${cx} ${top - 7}V${top - 10}`}
              />
            ))}
          </g>
        );
      })}
      <path d={HM_WINDOWS} strokeWidth={0.9} />
      {/* crowning dome + finial */}
      <path d="M86 40Q86 22 100 16Q114 22 114 40M100 16V8" />
      <circle cx={100} cy={6.5} r={1.5} />
      {/* plinth */}
      <path d="M2 160H198M6 166H194" />
    </svg>
  );
}

/* ---------- Jal Mahal: palace with corner chhatris floating on water ---------- */
function chhatri(cx: number, base: number, s = 1) {
  return `M${cx - 7 * s} ${base}V${base - 8 * s}M${cx + 7 * s} ${base}V${base - 8 * s}M${cx - 9 * s} ${base - 8 * s}H${cx + 9 * s}M${cx - 9 * s} ${base - 8 * s}Q${cx - 9 * s} ${base - 20 * s} ${cx} ${base - 24 * s}Q${cx + 9 * s} ${base - 20 * s} ${cx + 9 * s} ${base - 8 * s}M${cx} ${base - 24 * s}V${base - 28 * s}`;
}
function archRow(x0: number, x1: number, yb: number, n: number) {
  const step = (x1 - x0) / n;
  let d = "";
  for (let k = 0; k < n; k++) {
    const cx = x0 + step * (k + 0.5);
    d += `M${cx - 3} ${yb}V${yb - 6}Q${cx} ${yb - 11} ${cx + 3} ${yb - 6}V${yb}`;
  }
  return d;
}
const JM_DETAIL =
  chhatri(40, 46) +
  chhatri(160, 46) +
  chhatri(100, 46, 1.25) +
  archRow(44, 156, 61, 12) +
  archRow(44, 156, 78, 12);

export function JalMahal({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <rect x={40} y={46} width={120} height={34} />
      <path d="M40 63H160" />
      <path d={JM_DETAIL} strokeWidth={0.9} />
      {/* lake ripples */}
      <path
        d="M14 88q8-4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0M30 96q8-4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0M54 104q8-4 16 0t16 0 16 0 16 0 16 0 16 0"
        strokeWidth={0.9}
        opacity={0.8}
      />
    </svg>
  );
}

/* ---------- Jaipur skyline silhouette: hills, fort walls, palaces ---------- */
function merlons(x0: number, x1: number, y: number, w = 8, gap = 6, h = 6) {
  let d = "";
  for (let x = x0; x + w <= x1; x += w + gap) d += `M${x} ${y}h${w}v-${h}h-${w}z`;
  return d;
}
function stepped(cx: number, base: number, widths: number[], h: number) {
  return widths
    .map((w, i) => `M${cx - w / 2} ${base - i * h}h${w}v-${h}h-${w}z`)
    .join("");
}
function dome(cx: number, base: number, r: number) {
  return `M${cx - r} ${base}Q${cx - r} ${base - r * 1.4} ${cx} ${base - r * 1.7}Q${cx + r} ${base - r * 1.4} ${cx + r} ${base}z M${cx - 0.8} ${base - r * 1.7}h1.6v-${r * 0.6}h-1.6z`;
}
const SKYLINE_FRONT = [
  // Amber-style fort wall with bastions climbing the left hills
  `M30 120V98H500V120Z`,
  merlons(30, 500, 98, 7, 6, 5),
  `M80 120V84h30v36z`, merlons(80, 110, 84, 5, 3.3, 4), dome(95, 80, 7),
  `M240 120V80h32v40z`, merlons(240, 272, 80, 5, 4, 4),
  `M410 120V86h30v34z`, merlons(410, 440, 86, 5, 3.3, 4), dome(425, 82, 7),
  // Hawa Mahal (stepped facade)
  stepped(680, 120, [150, 124, 98, 72, 46], 11),
  dome(680, 65, 10),
  // Jal Mahal (palace with chhatris)
  `M880 120V92h150v28z`,
  dome(880, 92, 9), dome(1030, 92, 9), dome(955, 92, 12),
  // small temples / chhatris
  `M565 120V100h30v20z`, dome(580, 100, 13),
  `M1110 120V96h34v24z`, dome(1127, 96, 15),
].join("");

export function JaipurSkyline({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMax slice"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M0 120V72C140 46 300 56 420 60c140 6 220-26 380-20 150 5 250 22 400 8v52z"
        opacity={0.45}
      />
      <path d={SKYLINE_FRONT} />
    </svg>
  );
}

/* ---------- Patang (kite) — for Jaipur's kite festival ---------- */
export function Kite({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 40 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M20 2L36 20L20 38L4 20Z" fill="currentColor" fillOpacity={0.18} />
      <path d="M20 2V38M4 20Q20 12 36 20" strokeWidth={1} />
      <path d="M20 38q-6 8 0 14t0 16" strokeWidth={1} />
      <path d="M16 48l4 2 4-2M16 60l4 2 4-2" strokeWidth={1} />
    </svg>
  );
}

/* ---------- Jharokha arch ornament — a delicate section divider ---------- */
export function JharokhaDivider({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M6 20H58M102 20H154" opacity={0.6} />
      <path d="M62 20l3-3 3 3-3 3zM92 20l3-3 3 3-3 3z" fill="currentColor" />
      {/* cusped Rajput arch */}
      <path d="M71 24V15q0-3 2.5-4.5Q73 7 76 6q1-3 4-4 3 1 4 4 3 1 2.5 4.5Q89 12 89 15v9" />
      <path d="M75 24v-7q0-4 5-6 5 2 5 6v7" strokeWidth={0.9} />
      <circle cx={80} cy={1.6} r={1} fill="currentColor" />
    </svg>
  );
}
