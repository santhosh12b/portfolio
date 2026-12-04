import { useId } from 'react';

type Cls = { className?: string; style?: React.CSSProperties };

/** Fluffy cumulus cloud with a warm sunset underside. */
export function Cloud({ className, style, flip = false }: Cls & { flip?: boolean }) {
  const id = useId().replace(/:/g, '');
  const puffs: [number, number, number][] = [
    [80, 150, 62], [150, 110, 78], [240, 95, 88], [330, 125, 70], [390, 160, 52],
    [40, 185, 45], [130, 180, 70], [220, 175, 80], [310, 180, 72], [400, 195, 40],
    [190, 60, 55], [280, 55, 48],
  ];
  return (
    <svg
      viewBox="-40 -30 520 290"
      overflow="visible"
      className={className}
      style={{ ...style, overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`g${id}`} gradientUnits="userSpaceOnUse" cx="210" cy="60" r="200">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fbf6f2" />
          <stop offset="85%" stopColor="#f2d6cc" />
          <stop offset="100%" stopColor="#e8c0b6" />
        </radialGradient>
        <filter id={`f${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="18" />
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <g filter={`url(#f${id})`} fill={`url(#g${id})`}>
        {puffs.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
        <rect x="20" y="180" width="400" height="60" rx="30" />
      </g>
    </svg>
  );
}

/**
 * A paper plane that flies along its own dashed trail, banking with the curve.
 * The trail draws in behind the plane, then the loop restarts.
 */
export function FlightPath({
  className,
  d = 'M10 110 C 90 40, 170 130, 270 80 S 430 20, 590 60',
  duration = 7,
}: Cls & { d?: string; duration?: number }) {
  const id = useId().replace(/:/g, '');
  const reduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const dur = `${duration}s`;
  // Plane drawn nose-first along +x, centred on the origin so rotate="auto" banks it correctly.
  const plane = (
    <g transform="rotate(18.4) translate(-32 -24)" filter={`url(#s${id})`}>
      <path d="M2 22 62 2 40 44 30 30Z" fill="#fff" />
      <path d="M30 30 62 2 24 40Z" fill="#dfe7f4" />
      <path d="M30 30 24 40 26 31Z" fill="#c4d1e8" />
    </g>
  );

  return (
    <svg viewBox="0 0 600 150" overflow="visible" className={className} style={{ overflow: 'visible' }} aria-hidden="true">
      <defs>
        <filter id={`s${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1e3c78" floodOpacity=".25" />
        </filter>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="-50" y="-50" width="700" height="250">
          <path d={d} fill="none" stroke="#fff" strokeWidth="8" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1">
            {!reduced && (
              <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.85;1" dur={dur} repeatCount="indefinite" />
            )}
          </path>
        </mask>
      </defs>

      {/* faint full route, then the bright trail revealed behind the plane */}
      <path d={d} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke="rgba(255,255,255,.85)"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
        mask={reduced ? undefined : `url(#m${id})`}
      />

      {reduced ? (
        <g transform="translate(590 60) rotate(-10) scale(.9)">{plane}</g>
      ) : (
        <g>
          <g transform="scale(.9)">{plane}</g>
          <animateMotion dur={dur} repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" path={d} />
          <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.78;0.85;1" dur={dur} repeatCount="indefinite" />
        </g>
      )}
    </svg>
  );
}

/** White origami paper plane. */
export function PaperPlane({ className, style }: Cls) {
  return (
    <svg viewBox="0 0 64 48" className={className} style={style} aria-hidden="true">
      <path d="M2 22 62 2 40 44 30 30Z" fill="#fff" />
      <path d="M30 30 62 2 24 40Z" fill="#dfe7f4" />
      <path d="M30 30 24 40 26 31Z" fill="#c4d1e8" />
    </svg>
  );
}

/** Dashed flight path, drawn as a loose curve. */
export function DashedPath({
  className,
  style,
  d = 'M0 60 C 80 0, 160 120, 260 50 S 420 10, 500 60',
  color = 'rgba(255,255,255,.75)',
}: Cls & { d?: string; color?: string }) {
  return (
    <svg viewBox="0 0 500 120" fill="none" className={className} style={style} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} stroke={color} strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Four-point sparkle star (outline or filled). */
export function Sparkle({ className, style, filled = false }: Cls & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 0C12.8 7 17 11.2 24 12 17 12.8 12.8 17 12 24 11.2 17 7 12.8 0 12 7 11.2 11.2 7 12 0Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 0.9}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Fuzzy white daisy with a yellow centre. */
export function Daisy({ className, style }: Cls) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true">
      <defs>
        <filter id={`d${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
        <radialGradient id={`c${id}`}>
          <stop offset="0%" stopColor="#ffe14d" />
          <stop offset="100%" stopColor="#f2b705" />
        </radialGradient>
      </defs>
      <g filter={`url(#d${id})`}>
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="52" rx="34" ry="48" fill="#fff" transform={`rotate(${i * 60} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="30" fill={`url(#c${id})`} />
      </g>
    </svg>
  );
}

/** Thin hand-drawn style underline / arrow squiggle. */
export function Squiggle({ className, style }: Cls) {
  return (
    <svg viewBox="0 0 120 20" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M2 12 C 20 2, 30 20, 50 10 S 80 2, 100 12 L 118 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export const GithubIcon = ({ className }: Cls) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon = ({ className }: Cls) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const InstagramIcon = ({ className }: Cls) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
