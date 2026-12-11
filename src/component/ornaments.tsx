// Hand-built SVG ornaments drawn from Indian folk and temple art:
// mandala (rangoli), toran (marigold garland), temple border, lotus, diya.
import type { CSSProperties } from "react";

const petal = (r1: number, r2: number, w: number) => {
  const mid = (r1 + r2) / 2;
  return `M 0 ${-r1} Q ${w} ${-mid} 0 ${-r2} Q ${-w} ${-mid} 0 ${-r1} Z`;
};

const lobe = (r1: number, r2: number, w: number) =>
  `M ${-w} ${-r1} C ${-w} ${-r2}, ${w} ${-r2}, ${w} ${-r1}`;

const ring = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

/** Concentric rangoli mandala. `draw` makes every stroke trace itself in. */
export function Mandala({
  className = "",
  draw = false,
  style,
}: {
  className?: string;
  draw?: boolean;
  style?: CSSProperties;
}) {
  const pl = draw ? { pathLength: 1 } : {};
  return (
    <svg
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
      className={`${draw ? "mandala-draw" : ""} ${className}`}
      style={style}
    >
      <circle r="4" {...pl} />
      <circle r="9" strokeDasharray={draw ? undefined : "1 1.6"} {...pl} />
      {ring(8).map((a) => (
        <path key={`p8-${a}`} d={petal(10, 30, 7)} transform={`rotate(${a})`} {...pl} />
      ))}
      {ring(8).map((a) => (
        <path key={`p8b-${a}`} d={petal(14, 26, 3)} transform={`rotate(${a + 22.5})`} {...pl} />
      ))}
      <circle r="33" {...pl} />
      <circle r="36" strokeDasharray={draw ? undefined : "0.8 2"} {...pl} />
      {ring(16).map((a) => (
        <path key={`p16-${a}`} d={petal(37, 56, 6)} transform={`rotate(${a})`} {...pl} />
      ))}
      <circle r="59" {...pl} />
      {ring(24).map((a) => (
        <circle key={`d24-${a}`} cx="0" cy="-63" r="1.6" transform={`rotate(${a})`} {...pl} />
      ))}
      {ring(32).map((a) => (
        <path key={`l32-${a}`} d={lobe(67, 80, 6.4)} transform={`rotate(${a})`} {...pl} />
      ))}
      <circle r="67" {...pl} />
      <circle r="84" {...pl} />
      {ring(48).map((a) => (
        <path key={`t48-${a}`} d="M -3 -86 L 0 -93 L 3 -86" transform={`rotate(${a})`} {...pl} />
      ))}
      {ring(12).map((a) => (
        <circle key={`o12-${a}`} cx="0" cy="-97" r="1.8" transform={`rotate(${a})`} {...pl} />
      ))}
    </svg>
  );
}

function Marigold({ cx, cy, r = 9 }: { cx: number; cy: number; r?: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {ring(12).map((a) => (
        <circle key={a} cx="0" cy={-r * 0.62} r={r * 0.42} fill="#e8790f" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.7} fill="#f6a31b" />
      {ring(8).map((a) => (
        <circle key={`i${a}`} cx="0" cy={-r * 0.32} r={r * 0.22} fill="#ffc73a" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.18} fill="#b5480c" />
    </g>
  );
}

/** One swag of a toran: marigolds at each end, a mango leaf hanging in the middle. */
function ToranSegment({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 92" className="h-[70px] w-[92px] shrink-0 sm:h-[92px] sm:w-[120px]" aria-hidden="true">
      <path d="M 0 6 Q 60 40 120 6" stroke="#c8962f" strokeWidth="1.4" fill="none" />
      <g className="toran-leaf" style={{ animationDelay: `${(index % 5) * -0.7}s` }}>
        <line x1="60" y1="23" x2="60" y2="34" stroke="#c8962f" strokeWidth="1" />
        <path d="M 60 32 C 47 46, 50 70, 60 86 C 70 70, 73 46, 60 32 Z" fill="#2f7a3a" />
        <path d="M 60 34 L 60 84" stroke="#9ccf7d" strokeWidth="0.9" />
        <Marigold cx={60} cy={26} r={6} />
      </g>
      {[20, 40, 80, 100].map((x) => (
        <Marigold key={x} cx={x} cy={6 + 68 * (x / 120) * (1 - x / 120)} r={7.5} />
      ))}
      <Marigold cx={0} cy={7} r={9.5} />
    </svg>
  );
}

/** Garland hung across the top of the hero, as over a doorway at Diwali. */
export function Toran({ segments = 18 }: { segments?: number }) {
  return (
    <div className="pointer-events-none flex w-full justify-center overflow-hidden" aria-hidden="true">
      {Array.from({ length: segments }, (_, i) => (
        <ToranSegment key={i} index={i} />
      ))}
    </div>
  );
}

/** Woven temple / sari border: stepped gopuram triangles with dots. */
export function TempleBorder({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const id = `tb-${flip ? "f" : "n"}`;
  return (
    <svg
      className={`block h-[18px] w-full ${className}`}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="28" height="18" patternUnits="userSpaceOnUse">
          <rect width="28" height="2" fill="var(--gold)" />
          <path d="M 2 18 L 2 14 L 6 14 L 6 10 L 10 10 L 10 6 L 18 6 L 18 10 L 22 10 L 22 14 L 26 14 L 26 18 Z" fill="var(--kumkum)" />
          <path d="M 10 18 L 10 13 L 14 9 L 18 13 L 18 18 Z" fill="var(--haldi)" />
          <circle cx="0" cy="12" r="1.6" fill="var(--gold)" />
          <circle cx="28" cy="12" r="1.6" fill="var(--gold)" />
        </pattern>
      </defs>
      <rect width="100%" height="18" fill={`url(#${id})`} />
    </svg>
  );
}

export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M32 4 C 24 14, 24 28, 32 36 C 40 28, 40 14, 32 4 Z" fill="var(--kumkum)" />
      <path d="M32 36 C 20 32, 12 22, 12 12 C 22 14, 30 24, 32 36 Z" fill="var(--saffron)" />
      <path d="M32 36 C 44 32, 52 22, 52 12 C 42 14, 34 24, 32 36 Z" fill="var(--saffron)" />
      <path d="M32 36 C 18 37, 6 32, 2 24 C 14 22, 26 28, 32 36 Z" fill="var(--haldi)" />
      <path d="M32 36 C 46 37, 58 32, 62 24 C 50 22, 38 28, 32 36 Z" fill="var(--haldi)" />
    </svg>
  );
}

/** Small divider: line · lotus · line. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-[var(--gold)]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
      <Lotus className="h-5 w-8" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--gold)] to-[var(--gold)]" />
    </div>
  );
}

/** Clay oil lamp with a flickering flame. */
export function Diya({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={className} aria-hidden="true">
      <ellipse cx="24" cy="14" rx="9" ry="12" fill="var(--haldi)" opacity="0.25" className="diya-glow" />
      <path className="diya-flame" d="M24 4 C 28 10, 29 15, 24 20 C 19 15, 20 10, 24 4 Z" fill="#ffb11b" />
      <path className="diya-flame" d="M24 10 C 26 13, 26 16, 24 19 C 22 16, 22 13, 24 10 Z" fill="#fff1a8" />
      <path d="M4 22 C 8 38, 40 38, 44 22 C 36 26, 12 26, 4 22 Z" fill="#b5532a" />
      <path d="M4 22 C 12 26, 36 26, 44 22" stroke="#7a2e14" strokeWidth="1.2" fill="none" />
      <circle cx="16" cy="30" r="1.3" fill="var(--haldi)" />
      <circle cx="24" cy="31.5" r="1.3" fill="var(--haldi)" />
      <circle cx="32" cy="30" r="1.3" fill="var(--haldi)" />
    </svg>
  );
}

/** Ornate corner bracket (mehndi-style curl), rotate for each corner. */
export function Corner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="var(--gold)" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 38 V 10 Q 2 2 10 2 H 38" />
      <path d="M8 38 V 14 Q 8 8 14 8 H 38" strokeWidth="0.7" />
      <path d="M14 14 C 20 14, 22 20, 18 22 C 15 23, 13 20, 15 18" />
      <circle cx="4.5" cy="4.5" r="1.8" fill="var(--kumkum)" stroke="none" />
    </svg>
  );
}

/** Shared clip-path for the pointed Mughal (jharokha) arch. Render once. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
          <path d="M0 1 V0.36 C0 0.2 0.22 0.13 0.36 0.08 C0.44 0.05 0.48 0.03 0.5 0 C0.52 0.03 0.56 0.05 0.64 0.08 C0.78 0.13 1 0.2 1 0.36 V1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
