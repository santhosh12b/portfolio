import { siFigma, siLaravel, siN8n, siReact } from 'simple-icons';

type Brand = { bg: string; fg: string; path?: string; text?: string; ring?: string };

/*
 * App-style tiles for each tool. Logos come from simple-icons (CC0); Photoshop isn't in that
 * set, so it's drawn as Adobe's familiar navy "Ps" tile.
 */
const BRANDS: Record<string, Brand> = {
  Figma: { bg: '#1e1e1e', fg: '#ffffff', path: siFigma.path },
  n8n: { bg: '#ffffff', fg: '#ea4b71', path: siN8n.path, ring: '#ea4b7133' },
  React: { bg: '#20232a', fg: '#61dafb', path: siReact.path },
  Laravel: { bg: '#ffffff', fg: '#ff2d20', path: siLaravel.path, ring: '#ff2d2033' },
  Photoshop: { bg: '#001e36', fg: '#31a8ff', text: 'Ps' },
  JavaScript: { bg: '#f7df1e', fg: '#1b1b1b', text: 'JS' },
};

/** Figma's logo in its real five colours (simple-icons is single-colour). */
function FigmaColor() {
  return (
    <svg viewBox="0 0 38 57" className="h-6 w-6" aria-hidden="true">
      <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

export function SoftwareIcon({ name }: { name: string }) {
  const b = BRANDS[name];
  if (!b) return null;
  return (
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] shadow-[0_8px_18px_rgba(47,99,180,.22)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]"
      style={{ background: b.bg, boxShadow: b.ring ? `inset 0 0 0 1.5px ${b.ring}, 0 8px 18px rgba(47,99,180,.18)` : undefined }}
      aria-hidden="true"
    >
      {name === 'Figma' ? (
        <FigmaColor />
      ) : b.path ? (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill={b.fg}>
          <path d={b.path} />
        </svg>
      ) : name === 'JavaScript' ? (
        <span className="mt-auto mb-1.5 ml-auto mr-1.5 text-[15px] font-extrabold leading-none" style={{ color: b.fg }}>
          {b.text}
        </span>
      ) : (
        <span className="rounded-[3px] text-[18px] font-bold leading-none" style={{ color: b.fg }}>
          {b.text}
        </span>
      )}
    </span>
  );
}
